
export enum UserRole {
  ADMIN = 'ADMIN',
  FISCAL = 'FISCAL',
  CONTRIBUINTE = 'CONTRIBUINTE',
  AUDITOR = 'AUDITOR'
}

export enum TaxRegime {
  SIMPLES_NACIONAL = 'SIMPLES_NACIONAL',
  LUCRO_PRESUMIDO = 'LUCRO_PRESUMIDO',
  LUCRO_REAL = 'LUCRO_REAL',
  MEI = 'MEI',
  IMUNE = 'IMUNE',
  ISENTO = 'ISENTO'
}

export interface CnaeActivity {
  code: string;
  description: string;
  itemLc116: string;
  aliquota: number;
}

export type TaxpayerStatus = 'PENDENTE' | 'ATIVO' | 'SUSPENSO' | 'BAIXADO' | 'REJEITADO';

export interface Taxpayer {
  id: string;
  document: string;
  name: string;
  tradingName?: string;
  municipalRegistration: string;
  email: string;
  phone: string;
  regime: TaxRegime;
  simplesNacional: boolean;
  activities: CnaeActivity[];
  status: TaxpayerStatus;
  needsProfileCompletion?: boolean;
}

export interface Nfse {
  id: string;
  numero: number;
  codigoVerificacao: string;
  dataEmissao: string;
  competencia: string;
  valorServicos: number;
  valorIss: number;
  valorIbs?: number; // Transição EC 132/2023
  valorCbs?: number; // Transição EC 132/2023
  aliquota: number;
  prestador: {
    nome: string;
    cnpj: string;
    inscricaoMunicipal: string;
    email: string;
    endereco: string;
  };
  tomador: {
    nome: string;
    documento: string;
    email: string;
    endereco: string;
  };
  servico: {
    itemLista: string;
    codigoCnae: string;
    discriminacao: string;
    municipioPrestacao: string;
    codigoIbgeMunicipio: string;
  };
  status: 'NORMAL' | 'CANCELADA' | 'SUBSTITUIDA';
  indicadores: {
    retencaoFonte: boolean;
    exigibilidadeSuspensa: boolean;
    isencao: boolean;
  };
}

// Fix for: Module '"./types"' has no exported member 'User'
export interface User {
  id: string;
  name: string;
  document: string;
  role: UserRole;
  email: string;
  twoFactorEnabled?: boolean;
  needsProfileCompletion?: boolean;
}

// Fix for: Module '"../types"' has no exported member 'AccessLog'
export interface AccessLog {
  id: string;
  userId: string;
  userName: string;
  event: string;
  timestamp: string;
  ip: string;
  device: string;
}
