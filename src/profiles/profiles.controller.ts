import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, Param, ParseUUIDPipe, Post, Put, ValidationPipe , UseGuards } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile-dto';
import { UpdateProfileDto } from './dto/update-profile-dto';
import { ProfilesService } from './profiles.service';
import type { UUID } from 'crypto';
import { ProfilesGuard } from './profiles.guard';

@Controller('profiles')
export class ProfilesController {
    constructor(private profilesService : ProfilesService){}

    // GET/profiles
    @Get()
    findAll() {
        return this.profilesService.findAll();
    }

    // GET/profiles/:id
    @Get(':id')
    findOne(@Param('id',ParseUUIDPipe) id: UUID) {
        return this.profilesService.findOne(id);
        //throw new HttpException('Not found',HttpStatus.NOT_FOUND)
    }

    // POST/profiles
    @Post()
    create(@Body(new ValidationPipe()) createProfileDto:CreateProfileDto) {
        return this.profilesService.create(createProfileDto);
    }

    // PUT/profiles/:id
    @Put(':id')
    update(@Param('id',ParseUUIDPipe) id: UUID, @Body(new ValidationPipe()) updateProfileDto: UpdateProfileDto){
        return this.profilesService.update(id,updateProfileDto);
    }

    // DELETE/profiles/:id
    @Delete('delete/:id')
    @UseGuards(ProfilesGuard)
    @HttpCode(HttpStatus.OK)
    remove(@Param('id',ParseUUIDPipe) id: UUID) {
        return this.profilesService.remove(id);
    }

}
