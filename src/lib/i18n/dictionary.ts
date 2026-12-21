import type { LocaleCode } from './config';

type CoreCopy = {
  desk: string;
  predictions: string;
  legends: string;
  markets: string;
  compare: string;
  pricing: string;
  login: string;
  register: string;
  signOut: string;
  newTask: string;
  searchTasks: string;
  library: string;
  examples: string;
  tools: string;
  topUp: string;
  chooseMaster: string;
  researchIdeas: string;
  marketNews: string;
  masters: string;
};

export const CORE_COPY: Record<LocaleCode, CoreCopy> = {
  en: { desk: 'Desk', predictions: 'Predictions', legends: 'Legends', markets: 'Markets', compare: 'Compare', pricing: 'Pricing', login: 'Log in', register: 'Register', signOut: 'Sign out', newTask: 'New task', searchTasks: 'Search tasks', library: 'Library', examples: 'Examples', tools: 'Tools', topUp: 'Top up', chooseMaster: 'Choose a master', researchIdeas: 'Research ideas', marketNews: 'Market news', masters: 'Masters' },
  'zh-CN': { desk: '工作台', predictions: '预测研究', legends: '大师阵容', markets: '市场', compare: '对比', pricing: '价格', login: '登录', register: '注册', signOut: '退出', newTask: '新任务', searchTasks: '搜索任务', library: '资料库', examples: '示例', tools: '工具', topUp: '充值', chooseMaster: '选择回答大师', researchIdeas: '研究思路', marketNews: '市场新闻', masters: '大师' },
  'zh-TW': { desk: '工作台', predictions: '預測研究', legends: '大師陣容', markets: '市場', compare: '比較', pricing: '價格', login: '登入', register: '註冊', signOut: '登出', newTask: '新任務', searchTasks: '搜尋任務', library: '資料庫', examples: '範例', tools: '工具', topUp: '充值', chooseMaster: '選擇回答大師', researchIdeas: '研究想法', marketNews: '市場新聞', masters: '大師' },
  ja: { desk: 'デスク', predictions: '予測研究', legends: 'マスター', markets: '市場', compare: '比較', pricing: '料金', login: 'ログイン', register: '登録', signOut: 'ログアウト', newTask: '新しいタスク', searchTasks: 'タスクを検索', library: 'ライブラリ', examples: '例', tools: 'ツール', topUp: 'チャージ', chooseMaster: '回答するマスターを選択', researchIdeas: 'リサーチ案', marketNews: '市場ニュース', masters: 'マスター' },
  ko: { desk: '데스크', predictions: '예측 연구', legends: '마스터', markets: '시장', compare: '비교', pricing: '요금', login: '로그인', register: '가입', signOut: '로그아웃', newTask: '새 작업', searchTasks: '작업 검색', library: '라이브러리', examples: '예시', tools: '도구', topUp: '충전', chooseMaster: '답변할 마스터 선택', researchIdeas: '리서치 아이디어', marketNews: '시장 뉴스', masters: '마스터' },
  es: { desk: 'Espacio', predictions: 'Predicciones', legends: 'Maestros', markets: 'Mercados', compare: 'Comparar', pricing: 'Precios', login: 'Iniciar sesión', register: 'Registrarse', signOut: 'Cerrar sesión', newTask: 'Nueva tarea', searchTasks: 'Buscar tareas', library: 'Biblioteca', examples: 'Ejemplos', tools: 'Herramientas', topUp: 'Recargar', chooseMaster: 'Elegir maestro', researchIdeas: 'Ideas de investigación', marketNews: 'Noticias del mercado', masters: 'Maestros' },
  fr: { desk: 'Bureau', predictions: 'Prévisions', legends: 'Maîtres', markets: 'Marchés', compare: 'Comparer', pricing: 'Tarifs', login: 'Connexion', register: 'Inscription', signOut: 'Déconnexion', newTask: 'Nouvelle tâche', searchTasks: 'Rechercher', library: 'Bibliothèque', examples: 'Exemples', tools: 'Outils', topUp: 'Recharger', chooseMaster: 'Choisir un maître', researchIdeas: 'Idées de recherche', marketNews: 'Actualités du marché', masters: 'Maîtres' },
  de: { desk: 'Arbeitsbereich', predictions: 'Prognosen', legends: 'Meister', markets: 'Märkte', compare: 'Vergleichen', pricing: 'Preise', login: 'Anmelden', register: 'Registrieren', signOut: 'Abmelden', newTask: 'Neue Aufgabe', searchTasks: 'Aufgaben suchen', library: 'Bibliothek', examples: 'Beispiele', tools: 'Werkzeuge', topUp: 'Aufladen', chooseMaster: 'Meister auswählen', researchIdeas: 'Rechercheideen', marketNews: 'Marktnachrichten', masters: 'Meister' },
  'pt-BR': { desk: 'Painel', predictions: 'Previsões', legends: 'Mestres', markets: 'Mercados', compare: 'Comparar', pricing: 'Preços', login: 'Entrar', register: 'Criar conta', signOut: 'Sair', newTask: 'Nova tarefa', searchTasks: 'Buscar tarefas', library: 'Biblioteca', examples: 'Exemplos', tools: 'Ferramentas', topUp: 'Adicionar créditos', chooseMaster: 'Escolher mestre', researchIdeas: 'Ideias de pesquisa', marketNews: 'Notícias do mercado', masters: 'Mestres' },
};
