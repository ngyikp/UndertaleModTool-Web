import {z} from 'zod/mini';

import {sendMessageToWorkerAsPromise} from '../worker/worker-handler';

export type GetRoomInfoByNameRequest = {
	type: 'getRoomInfoByName';
	name: string;
};

export type GetRoomInfoByNameResult = RoomInfoType;

// Info about UndertaleRoom. Keep this in sync with `src/Serializers/RoomInfo.cs`
export const RoomInfoSchema = z.object({
	Id: z.int(),
	Width: z.int(),
	Height: z.int(),
	Persistent: z.boolean(),
});

type RoomInfoType = z.infer<typeof RoomInfoSchema>;

export function getRoomInfoByName(name: string) {
	return sendMessageToWorkerAsPromise<GetRoomInfoByNameResult>({
		type: 'getRoomInfoByName',
		name,
	});
}
