"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../entities/user.entity");
let UsersService = class UsersService {
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    async findOrCreate(telegramId, username) {
        let user = await this.usersRepository.findOne({
            where: { telegram_id: telegramId }
        });
        if (!user) {
            user = this.usersRepository.create({
                telegram_id: telegramId,
                username: username || `User_${telegramId}`,
                role: user_entity_1.UserRole.USER,
            });
            await this.usersRepository.save(user);
        }
        return user;
    }
    async findById(id) {
        return this.usersRepository.findOne({ where: { id } });
    }
    async findByTelegramId(telegramId) {
        return this.usersRepository.findOne({ where: { telegram_id: telegramId } });
    }
    async updateProfile(id, data) {
        await this.usersRepository.update(id, data);
        return this.findById(id);
    }
    async getAdmins() {
        return this.usersRepository.find({ where: { role: user_entity_1.UserRole.ADMIN } });
    }
    async setAdmin(telegramId) {
        await this.usersRepository.update({ telegram_id: telegramId }, { role: user_entity_1.UserRole.ADMIN });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map