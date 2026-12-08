import { KnowledgeDoc } from './knowledge';

/**
 * Recuperador lexical BM25 em memória, ajustado para português.
 * Não depende de serviço de embeddings, então roda bem em serverless (Vercel).
 */

const STOPWORDS = new Set(
  (
    'a o as os um uma uns umas de do da dos das em no na nos nas por pelo pela para pra com sem ' +
    'e ou que se ao aos à às é ser foi sao são tem ter como qual quais quem onde quando ' +
    'ele ela eles elas seu sua seus suas dele dela isso isto esse essa este esta mais muito ja já ' +
    'me te lhe voce você vc sobre tambem também nao não sim ' +
    // inglês
    'the of and to in is it what which who whom does did do has have had he his him an are was were ' +
    'at on for with about from this that these those you your can could would i my me any there'
  ).split(/\s+/),
);

// sinônimos e grafias diferentes que devem virar o mesmo termo
const SYNONYMS: [RegExp, string][] = [
  [/\basp\.?\s?net( core)?\b/g, ' dotnet aspnet '],
  [/(^|\s)\.net( core)?\b/g, ' dotnet '],
  [/\bdot\s?net\b/g, ' dotnet '],
  [/\bc#|\bcsharp\b/g, ' csharp dotnet '],
  [/\bnode(\.?js)?\b/g, ' nodejs '],
  [/\bnest(\.?js)?\b/g, ' nestjs nodejs '],
  [/\bpostgres(ql|s)?\b/g, ' postgresql '],
  [/\bmongo(\s?db)?\b/g, ' mongodb '],
  [/\bsql\s?server\b|\bmssql\b/g, ' sqlserver '],
  [/\breact\s?native\b/g, ' reactnative mobile '],
  [/\bnext(\.?js)?\b/g, ' nextjs '],
  [/\bmicro\s?servi\w*/g, ' microsservicos '],
  [/\bmonolit\w*/g, ' monolito '],
  [/\bfirestore\b/g, ' firebase '],
  [/\bapps?\b|\baplicativos?\b/g, ' app '],
  [/\bcelular\b|\bsmartphone\b/g, ' mobile '],
  // perguntas em inglês → termos da base (que está em português)
  [/\bdatabases?\b/g, ' banco dados '],
  [/\bcareer\b|\bwork history\b|\bjobs?\b/g, ' carreira experiencia '],
  [/\bexperience\b|\bworked\b/g, ' experiencia '],
  [/\bpublish(ed|es)?\b|\bshipped\b/g, ' publicado '],
  [/\bstores?\b/g, ' loja '],
  [
    /\bhealth(care)?\b|\btele(medicine|health)\b|\bdoctors?\b/g,
    ' saude telemedicina ',
  ],
  [
    /\beducation\b|\bdegree\b|\buniversity\b|\bcollege\b|\bstud(y|ied|ies)\b/g,
    ' formacao graduacao ',
  ],
  [/\bcontact\b|\breach\b|\bhire\b/g, ' contato '],
  [/\bprivate\b|\bconfidential\b/g, ' privado confidencial '],
  [/\barchitecture\b/g, ' arquitetura '],
  [/\bleadership\b|\blead\b/g, ' lideranca '],
  [/\bpapers?\b|\bpublications?\b|\bresearch\b/g, ' publicacoes pesquisa '],
  [/\bcity( hall)?\b|\bgovernment\b/g, ' prefeitura '],
  [/\bage\b|\bhow old\b|\bborn\b/g, ' idade nascimento '],
  [/\bskills?\b|\btechnolog(y|ies)\b/g, ' stack tecnologia '],
  [/\bcurrent(ly)?\b|\bnow\b|\btoday\b/g, ' atual hoje '],
  [/\bmobility\b|\bbus(es)?\b/g, ' mobilidade onibus '],
  [/\badopt(ion)?\b|\bpets?\b/g, ' adocao pet '],
  [/\b(property )?tax\b/g, ' imposto '],
];

// termos canônicos que não passam pelo "stemming" de plural
const PROTECTED = new Set([
  'nodejs',
  'nestjs',
  'nextjs',
  'microsservicos',
  'aws',
  'ios',
  'gps',
]);

const stripAccents = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function tokenize(text: string): string[] {
  let t = ' ' + stripAccents(text.toLowerCase()) + ' ';
  for (const [re, rep] of SYNONYMS) t = t.replace(re, rep);
  return t
    .split(/[^a-z0-9#]+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map((w) =>
      w.length > 4 && w.endsWith('s') && !PROTECTED.has(w) ? w.slice(0, -1) : w,
    );
}

export interface ScoredDoc {
  doc: KnowledgeDoc;
  score: number;
}

export class Bm25Retriever {
  private readonly k1 = 1.4;
  private readonly b = 0.75;
  private readonly docTokens: string[][];
  private readonly df = new Map<string, number>();
  private readonly avgLen: number;

  constructor(private readonly docs: KnowledgeDoc[]) {
    // título e tags pesam mais: entram repetidos no texto indexado
    this.docTokens = docs.map((d) =>
      tokenize(
        [d.title, d.title, d.tags.join(' '), d.tags.join(' '), d.content].join(
          ' ',
        ),
      ),
    );
    for (const tokens of this.docTokens) {
      for (const term of new Set(tokens))
        this.df.set(term, (this.df.get(term) ?? 0) + 1);
    }
    this.avgLen =
      this.docTokens.reduce((s, t) => s + t.length, 0) /
      Math.max(1, docs.length);
  }

  private idf(term: string) {
    const n = this.docs.length;
    const df = this.df.get(term) ?? 0;
    return Math.log(1 + (n - df + 0.5) / (df + 0.5));
  }

  search(query: string, k = 4): ScoredDoc[] {
    const terms = [...new Set(tokenize(query))];
    if (terms.length === 0) return [];

    return this.docTokens
      .map((tokens, i) => {
        const tf = new Map<string, number>();
        for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
        let score = 0;
        for (const term of terms) {
          const f = tf.get(term) ?? 0;
          if (!f) continue;
          const norm =
            f + this.k1 * (1 - this.b + (this.b * tokens.length) / this.avgLen);
          score += this.idf(term) * ((f * (this.k1 + 1)) / norm);
        }
        return { doc: this.docs[i], score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, k);
  }
}
