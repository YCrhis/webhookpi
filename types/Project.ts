export interface ProjectRegister{
    name: string;
    idUser: string;
    isActive: boolean;
    webhookSecret?: string;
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
  __v: number;
}