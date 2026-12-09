declare interface Mutation {
  fileName: string;
  mutationSurvived?: boolean;
  mutationTested?: {
    tested: boolean;
    sourceFileHash: string;
    // hash of the co-located `<name>.test.<ext>` file, '' when there is none, absent for mutations tested before it was recorded
    testFileHash?: string;
    date: string;
    testCommand: string;
  };
  mutatedStatement?: string;
  issueCreated?: string;
  issueClosed?: boolean;
  type: string;
  text: string;
  id?: string;
  startIndex: number;
  endIndex: number;
  startPosition?: Parser.Point;
  endPosition?: Parser.Point;
  maxIssuesPerWeekReached?: boolean;
  line: number;
  codeLocationLink: string;
}

declare interface MutationType {
  nodeType: string;
  replacement?: {
    stringToReplace: string;
    replacement: string;
  };
  // matches on the node's own operator, so nested expressions are not mutated through their parent
  operator?: {
    from: string;
    to: string;
  };
  replaceFn?: (statement: string) => string;
}

declare interface MutationRunConfig {
  maxConcurrentOpenIssues: number;
  maxIssuesPerWeek: number;
  mutationsToTestInOneRun: number;
  lastRun?: string;
  mutationsTestedInLastRun?: number;
}

declare interface MutationState {
  mutations: { [key: string]: Mutation };
  config: MutationRunConfig;
}

declare type IssueState = 'OPEN' | 'CLOSED';
declare interface Issue {
  state: IssueState;
  openedDate: Date;
  title: string;
  id: string;
}
declare interface BaseClient {
  getDashboardCompletedTasks(): Promise<{ line: string; mutationId: string }[]>;
  createOrUpdateDashboardIssue(dashboardContent: string): Promise<void>;
  listOpenIssues: () => Promise<Issue[]>;
  listAllIssues: () => Promise<Issue[]>;
  close: (issueKey: string) => Promise<void>;
  createIssue: (body: string, title: string) => Promise<string>;
  updateIssue: (body: string, issueKey: string) => Promise<void>;
}

// declare class ParserLang {}

declare module 'tree-sitter-javascript' {
  export default ParserLang;
}

declare module 'tree-sitter-typescript' {
  export const typescript: ParserLang;
}

declare module '*.js' {
  class IssueClient {
    constructor();
    list: () => Promise<string[]>;
    close: (issueKey: string) => Promise<void>;
    create: (mutation: Mutation) => Promise<string>;
    update: (mutation: Mutation, issueKey: string) => Promise<void>;
  }

  export const executeScript: (script: string) => boolean | string;
  export const getCodeFromFile: (fileName: string) => string;
  export const getSourceFiles: () => Promise<string[]>;
  export const env: {
    SAVE_UNMATCHED: boolean;
    CREATE_ISSUES: boolean;
    FILE_GLOB: string;
    MUTATION_FILE: string;
  };
  export const config: {
    mutationsToTestInOneRun: number;
    maxConcurrentOpenIssues: number;
    maxIssuesPerWeek: number;
  };
  export const getClient: (env: { CREATE_ISSUES: boolean }) => IssueClient;

  export const DummyIssueClient: IssueClient;
  export const GithubIssueClient: IssueClient;
}
