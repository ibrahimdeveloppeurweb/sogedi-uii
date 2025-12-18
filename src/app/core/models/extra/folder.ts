export interface Folder {
    create: any;
    createdAt: any;
    files: File[];
    update: any;
    updatedAt: any;
    uuid: string;
}

export interface File {
    create: string;
    createdAt: any;
    fullPath: string;
    mimeType: string;
    name: string;
    size: number;
    src: string;
    update: any;
    updatedAt: any;
    uuid: string;
}