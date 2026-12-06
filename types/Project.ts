export interface ProjectRegister{
    name: string;
    idUser: string;
    isActive: boolean;
}

export interface ProjectI{
    _id: string;
    name: string;
    idUser?: string;
    isActive?: boolean;
}