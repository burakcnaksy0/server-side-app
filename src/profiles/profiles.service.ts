import { CreateProfileDto } from './dto/create-profile-dto';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { UpdateProfileDto } from './dto/update-profile-dto';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id:randomUUID(),
            name : "jon",
            surname:"snow",
            age:28
        },
        {
            id:randomUUID(),
            name:"micheal",
            surname:"scolfield",
            age:34   
        },
        {
            id:randomUUID(),
            name:"rick",
            surname:"grimes",
            age:26   
        }
    ];

    findAll(){
        return this.profiles;
    }

    findOne(id:string){
        const matchingProfile =  this.profiles.find((profile) => profile.id === id);

        if(!matchingProfile){
            throw new HttpException(`Profile with ID : ${id} not found.` , HttpStatus.NOT_FOUND)
        }
        return matchingProfile;
    }

    create(createProfileDto:CreateProfileDto){
        const createdProfile = {
            id : randomUUID(),
            ...createProfileDto
            // name : createProfileDto.name,
            // description : createProfileDto.description,
            // age : createProfileDto.age
        };
        this.profiles.push(createdProfile);
        return createdProfile;
    }

    update(id:string,updateProfileDto:UpdateProfileDto){
        const findProfile = this.findOne(id);
        
        if(!findProfile){
            throw new HttpException(`Profile with ID : ${id} not found.`,HttpStatus.NOT_FOUND)
        }

        findProfile.name = updateProfileDto.name;
        findProfile.surname = updateProfileDto.surname;
        findProfile.age = updateProfileDto.age;

        return findProfile;
    }

    remove(id:string){
        const deletedProfile  = this.profiles.findIndex(
            (profile) => profile.id === id
        );

        if(deletedProfile === -1){
            throw new HttpException(`Profile with ID : ${id} not found.`,HttpStatus.NOT_FOUND)
        }
        this.profiles.splice(deletedProfile,1)
    }
}
