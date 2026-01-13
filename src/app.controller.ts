import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { DataFile, DataFolder, FileAttribute } from './model';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  // DataFolder
  @Get('DataFolders')
  getDataFolders() {
    return this.appService.getDataFolders();
  }

  @Get('DataFolder')
  getDataFolderById(@Query('id') id: number) {
    return this.appService.getDataFolderWithDetails(id);
  }

  @Post('DataFolder')
  createDataFolder(@Body() dataFolder: Partial<DataFolder>) {
    return this.appService.createDataFolder(dataFolder);
  }

  @Put('DataFolder/:id')
  updateDataFolder(@Param('id') id: number, @Body() dataFolder: Partial<DataFolder>) {
    return this.appService.updateDataFolder(id, dataFolder);
  }

  @Delete('DataFolder/:id')
  deleteDataFolder(@Param('id') id: number) {
    return this.appService.deleteDataFolder(id);
  }

  // DataFile
  @Get('DataFiles')
  getDataFiles() {
    return this.appService.getDataFiles();
  }

  @Get('DataFile')
  getDataFileById(@Query('id') id: number) {
    return this.appService.getDataFileById(id);
  }

  @Post('DataFile')
  createDataFile(@Body() dataFile: Partial<DataFile>) {
    return this.appService.createDataFile(dataFile);
  }

  @Put('DataFile/:id')
  updateDataFile(@Param('id') id: number, @Body() dataFile: Partial<DataFile>) {
    return this.appService.updateDataFile(id, dataFile);
  }

  @Delete('DataFile/:id')
  deleteDataFile(@Param('id') id: number) {
    return this.appService.deleteDataFile(id);
  }

  // FileAttribute
  @Get('FileAttributes')
  getFileAttributes() {
    return this.appService.getFileAttributes();
  }

  @Get('FileAttribute')
  getFileAttributeById(@Query('id') id: number) {
    return this.appService.getFileAttributeById(id);
  }

  @Post('FileAttribute')
  createFileAttribute(@Body() fileAttribute: Partial<FileAttribute>) {
    return this.appService.createFileAttribute(fileAttribute);
  }

  @Put('FileAttribute/:id')
  updateFileAttribute(@Param('id') id: number, @Body() fileAttribute: Partial<FileAttribute>) {
    delete fileAttribute.dataFile; // Prevent changing the associated DataFile
    delete fileAttribute.attributeFilters; // Prevent changing the associated AttributeFilters
    return this.appService.updateFileAttribute(id, fileAttribute);
  }

  @Delete('FileAttribute/:id')
  deleteFileAttribute(@Param('id') id: number) {
    return this.appService.deleteFileAttribute(id);
  }

  // AttributeFilter
  @Get('AttributeFilters')
  getAttributeFilters() {
    return this.appService.getAttributeFilters();
  }

  @Get('AttributeFilter')
  getAttributeFilterById(@Query('id') id: number) {
    return this.appService.getAttributeFilterById(id);
  }

  // FilterParameter
  @Get('FilterParameter')
  getFilterParameter() {
    return 'FilterParameter';
  }

  // ParameterConstraint
  @Get('ParameterConstraint')
  getParameterConstraint() {
    return 'ParameterConstraint';
  }
}
