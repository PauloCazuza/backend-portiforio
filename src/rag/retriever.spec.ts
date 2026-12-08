import { knowledge } from './knowledge';
import { Bm25Retriever, tokenize } from './retriever';

describe('Bm25Retriever', () => {
  const retriever = new Bm25Retriever(knowledge);
  const top = (q: string) => retriever.search(q, 3).map((r) => r.doc.id);

  it('normaliza grafias de tecnologias', () => {
    expect(tokenize('Experiência com .NET Core e ASP.NET')).toEqual(
      expect.arrayContaining(['dotnet', 'aspnet']),
    );
    expect(tokenize('Postgress e Mongo DB')).toEqual(
      expect.arrayContaining(['postgresql', 'mongodb']),
    );
    expect(tokenize('NodeJs')).toContain('nodejs');
  });

  it.each([
    ['Quais apps da prefeitura ele fez?', 'prefeitura-sobral'],
    ['Ele já trabalhou com microsserviços?', 'arquitetura-microsservicos'],
    ['Sabe usar dotnet?', 'stack-dotnet'],
    ['Quais bancos de dados: postgres, sql server, mongo?', 'stack-dados'],
    ['Me fala do app de ônibus', 'app-mobsol'],
    ['Posso ver os projetos privados?', 'projetos-privados'],
    ['Como foi na Grendene?', 'grendene'],
    ['Qual o email dele?', 'contato'],
    ['Ele já publicou algum artigo?', 'publicacoes'],
    ['Trabalhou na Certsys?', 'certsys'],
    ['O que era o HelpTeen?', 'iniciacao-cientifica'],
    ['Onde ele estudou?', 'formacao'],
    ['Ele fez algum app de telemedicina?', 'app-vexis'],
    ['O que é o NrNow?', 'app-nrnow'],
    ['Quais apps da Vexis ele publicou?', 'vexis'],
    // perguntas em inglês
    ['Which databases does he use?', 'stack-dados'],
    ['Does he have microservices experience?', 'arquitetura-microsservicos'],
    ['What did he do at Grendene?', 'grendene'],
    ['Has he built any healthcare apps?', 'vexis'],
    ['Where did he study?', 'formacao'],
  ])('"%s" → %s', (q, expected) => {
    expect(top(q)).toContain(expected);
  });

  it('retorna vazio para pergunta sem termos úteis', () => {
    expect(retriever.search('o que é isso?')).toEqual([]);
  });
});
