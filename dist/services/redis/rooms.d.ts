import type Redis from "ioredis";
import { IOnlineUser } from "src/types/user";
export declare class OnlineRoom {
    private readonly redis;
    private readonly groupName;
    constructor(redis: Redis);
    set(sessionId: string, data: IOnlineUser): Promise<number>;
    get(roomId: string): Promise<Record<string, string>>;
    getFields(roomId: string, fields: string[]): Promise<string[]>;
    getField(roomId: string, field: string): Promise<string>;
    setField(roomId: string, keyValues: string[]): Promise<number>;
    setParticipantWithStreamId(sessionId: any, participantStreamId: any, participant: any): Promise<number>;
}
