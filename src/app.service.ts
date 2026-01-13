import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AttributeFilter, DataFile, DataFolder, FileAttribute } from './model';

@Injectable()
export class AppService {

  constructor(
    @InjectRepository(DataFolder) private dataFolderRepository: Repository<DataFolder>,
    @InjectRepository(DataFile) private dataFileRepository: Repository<DataFile>,
    @InjectRepository(FileAttribute) private fileAttributeRepository: Repository<FileAttribute>,
    @InjectRepository(AttributeFilter) private attributeFilterRepository: Repository<AttributeFilter>,
  ) { }

  getHello(): string {
    return 'Hello World!';
  }

  async getDataFolders(): Promise<DataFolder[]> {
    return this.dataFolderRepository.find();
  }

  async getDataFolderWithDetails(id: number): Promise<DataFolder | null> {
    return this.dataFolderRepository.findOne({ where: { id }, relations: ['dataFiles', 'dataFiles.fileAttributes', 'dataFiles.fileAttributes.attributeFilters'] });
  }

  async createDataFolder(dataFolder: Partial<DataFolder>): Promise<DataFolder> {
    return this.dataFolderRepository.save(dataFolder);
  }

  async updateDataFolder(id: number, dataFolder: Partial<DataFolder>): Promise<DataFolder | null> {
    await this.dataFolderRepository.update(id, dataFolder);
    return this.dataFolderRepository.findOne({ where: { id } });
  }

  async deleteDataFolder(id: number): Promise<{ message: string }> {
    const result = await this.dataFolderRepository.delete(id);
    if (result.affected === 0) {
      throw new Error(`DataFolder with id ${id} not found`);
    }
    return { message: `DataFolder with id ${id} deleted successfully` };
  }

  // DataFile
  async getDataFiles(): Promise<DataFile[]> {
    return this.dataFileRepository.find();
  }

  async getDataFileById(id: number): Promise<DataFile | null> {
    return this.dataFileRepository.findOne({ where: { id }, relations: ['fileAttributes', 'fileAttributes.attributeFilters'] });
  }

  async createDataFile(dataFile: Partial<DataFile>): Promise<DataFile> {
    return this.dataFileRepository.save(dataFile);
  }

  async updateDataFile(id: number, dataFile: Partial<DataFile>): Promise<DataFile | null> {
    await this.dataFileRepository.update(id, dataFile);
    return this.dataFileRepository.findOne({ where: { id } });
  }

  async deleteDataFile(id: number): Promise<{ message: string }> {
    const result = await this.dataFileRepository.delete(id);
    if (result.affected === 0) {
      throw new Error(`DataFile with id ${id} not found`);
    }
    return { message: `DataFile with id ${id} deleted successfully` };
  }

  // FileAttribute
  async getFileAttributes(): Promise<FileAttribute[]> {
    return this.fileAttributeRepository.find();
  }

  async getFileAttributeById(id: number): Promise<FileAttribute | null> {
    return this.fileAttributeRepository.findOne({ where: { id }, relations: ['attributeFilters'] });
  }

  async createFileAttribute(fileAttribute: Partial<FileAttribute>): Promise<FileAttribute> {
    return this.fileAttributeRepository.save(fileAttribute);
  }

  async updateFileAttribute(id: number, fileAttribute: Partial<FileAttribute>): Promise<FileAttribute | null> {
    await this.fileAttributeRepository.update(id, fileAttribute);
    return this.fileAttributeRepository.findOne({ where: { id } });
  }

  async deleteFileAttribute(id: number): Promise<{ message: string }> {
    const result = await this.fileAttributeRepository.delete(id);
    if (result.affected === 0) {
      throw new Error(`FileAttribute with id ${id} not found`);
    }
    return { message: `FileAttribute with id ${id} deleted successfully` };
  }

  // AttributeFilter
  async getAttributeFilters(): Promise<AttributeFilter[]> {
    return this.attributeFilterRepository.find();
  }

  async getAttributeFilterById(id: number): Promise<AttributeFilter | null> {
    return this.attributeFilterRepository.findOne({ where: { id } });
  }

  async createAttributeFilter(attributeFilter: Partial<AttributeFilter>): Promise<AttributeFilter> {
    return this.attributeFilterRepository.save(attributeFilter);
  }

  async updateAttributeFilter(id: number, attributeFilter: Partial<AttributeFilter>): Promise<AttributeFilter | null> {
    await this.attributeFilterRepository.update(id, attributeFilter);
    return this.attributeFilterRepository.findOne({ where: { id } });
  }

  async deleteAttributeFilter(id: number): Promise<{ message: string }> {
    const result = await this.attributeFilterRepository.delete(id);
    if (result.affected === 0) {
      throw new Error(`AttributeFilter with id ${id} not found`);
    }
    return { message: `AttributeFilter with id ${id} deleted successfully` };
  }
}
