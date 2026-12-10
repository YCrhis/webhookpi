export interface ProjectRegister{
    name: string;
    idUser: string;
    isActive: boolean;
    webhookSecret?: string;
    provider: "github"| "stripe"| "shopify"| "custom"
}

export interface ProjectI {
  _id: string;
  name: string;
  idUser: string;
  isActive: boolean;
  projectName: string;
  endpointId: string;
  createdAt: string;
  updatedAt: string;
  webhookSecret: string;
  provider: string;
  __v: number;
}