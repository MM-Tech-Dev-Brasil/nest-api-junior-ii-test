import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { FlavorService } from './flavor.service';
import { CreateFlavorDto } from './dto/create-flavor.dto';
import { UpdateFlavorDto } from './dto/update-flavor.dto';

@ApiTags('flavors')
@Controller('flavor')
export class FlavorController {
  constructor(private readonly flavorService: FlavorService) {}

  @Post()
  @ApiOperation({ summary: 'Create a flavor' })
  create(@Body() createFlavorDto: CreateFlavorDto) {
    return this.flavorService.create(createFlavorDto);
  }

  @Get()
  @ApiOperation({ summary: 'List all flavors' })
  findAll() {
    return this.flavorService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a flavor by id' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.flavorService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a flavor' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateFlavorDto: UpdateFlavorDto) {
    return this.flavorService.update(id, updateFlavorDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a flavor' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.flavorService.remove(id);
  }
}
