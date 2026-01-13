import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class DataFolder {
  @PrimaryGeneratedColumn()
  id: number;
  
  @OneToMany(() => DataFile, dataFile => dataFile.dataFolder)
  dataFiles: DataFile[];
  
  @Column()
  createDate: Date;
  
  @Column({ nullable: true })
  publishDate: Date;
  
  @Column()
  name: string;
}

@Entity()
export class DataFile {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => DataFolder, dataFolder => dataFolder.dataFiles)
  dataFolder: DataFolder;
  
  @OneToMany(() => FileAttribute, fileAttribute => fileAttribute.dataFile)
  fileAttributes: FileAttribute[];
  
  @Column()
  createDate: Date;
  
  @Column()
  name: string;
}

@Entity()
export class FileAttribute {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => DataFile, dataFile => dataFile.fileAttributes)
  dataFile: DataFile;

  @OneToMany(() => AttributeFilter, attributeFilter => attributeFilter.fileAttribute)
  attributeFilters: AttributeFilter[];
  
  @Column()
  name: string;
  
  @Column()
  include: boolean;
  
  @Column()
  required: boolean;
}

@Entity()
export class AttributeFilter {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => FileAttribute, fileAttribute => fileAttribute.attributeFilters)
  fileAttribute: FileAttribute;

  @Column({ type: 'jsonb', nullable: true, default: {} })
  parameters: JSON;
  
  @Column()
  name: string;
  
  @Column({ nullable: true })
  description: string;
}
