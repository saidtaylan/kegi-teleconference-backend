"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnlineRoom = void 0;
class OnlineRoom {
    constructor(redis) {
        this.redis = redis;
        this.groupName = "session";
        this.redis = redis;
    }
    async set(sessionId, data) {
        try {
            const a = await this.redis.hset(`${this.groupName}:${sessionId}`, data);
            return a;
        }
        catch (err) {
            throw err;
        }
    }
    get(roomId) {
        return this.redis.hgetall(`${this.groupName}:${roomId}`);
    }
    async getFields(roomId, fields) {
        return this.redis.hmget(`${this.groupName}:${roomId}`, ...fields);
    }
    async getField(roomId, field) {
        return this.redis.hget(`${this.groupName}:${roomId}`, field);
    }
    async setField(roomId, keyValues) {
        return this.redis.hset(`${this.groupName}:${roomId}`, ...keyValues);
    }
    async setParticipantWithStreamId(sessionId, participantStreamId, participant) {
        return this.redis.hset(`session:${sessionId}:participant:${participantStreamId}`, participant);
    }
}
exports.OnlineRoom = OnlineRoom;
//# sourceMappingURL=rooms.js.map