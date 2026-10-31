import type {
	DeleteDataFileRequest,
	DeleteDataFileResult,
} from '../messages/deleteDataFile';
import type {
	EditCodeTextByNameRequest,
	EditCodeTextByNameResult,
} from '../messages/editCodeTextByName';
import type {
	GetCodeInfoByNameRequest,
	GetCodeInfoByNameResult,
} from '../messages/getCodeInfoByName';
import type {
	GetDataFileLoadInfoRequest,
	GetDataFileLoadInfoResult,
} from '../messages/getDataFileLoadInfo';
import type {
	GetEmbeddedAudioInfoByIdRequest,
	GetEmbeddedAudioInfoByIdResult,
} from '../messages/getEmbeddedAudioInfoById';
import type {
	GetEmbeddedTextureInfoByIdRequest,
	GetEmbeddedTextureInfoByIdResult,
} from '../messages/getEmbeddedTextureInfoById';
import type {
	GetEntriesByModelTypeRequest,
	GetEntriesByModelTypeResult,
} from '../messages/getEntriesByModelType';
import type {
	GetExtensionInfoByNameRequest,
	GetExtensionInfoByNameResult,
} from '../messages/getExtensionInfoByName';
import type {
	GetGameInfoRequest,
	GetGameInfoResult,
} from '../messages/getGameInfo';
import type {
	GetGameObjectInfoByNameRequest,
	GetGameObjectInfoByNameResult,
} from '../messages/getGameObjectInfoByName';
import type {
	GetRoomInfoByNameRequest,
	GetRoomInfoByNameResult,
} from '../messages/getRoomInfoByName';
import type {
	GetSoundInfoByNameRequest,
	GetSoundInfoByNameResult,
} from '../messages/getSoundInfoByName';
import type {
	GetSpriteInfoByNameRequest,
	GetSpriteInfoByNameResult,
} from '../messages/getSpriteInfoByName';
import type {
	GetTexturePageInfoByIdRequest,
	GetTexturePageInfoByIdResult,
} from '../messages/getTexturePageInfoById';
import type {
	ListCodeEntriesRequest,
	ListCodeEntriesResult,
} from '../messages/listCodeEntries';
import type {ReadFileRequest, ReadFileResult} from '../messages/readFile';
import type {
	SaveDataFileRequest,
	SaveDataFileResult,
} from '../messages/saveDataFile';

export type WorkerStatuses =
	| 'LOADING'
	| 'PROCESSING'
	| 'MESSAGE_FROM_DOTNET'
	| 'FINISHED'
	| 'ERROR'
	| 'STOPPING';

export type WorkerRequest = {
	messageId: number;
	message:
		| {
				type: 'stopWorker';
		  }
		| ReadFileRequest
		| SaveDataFileRequest
		| DeleteDataFileRequest
		| GetDataFileLoadInfoRequest
		| ListCodeEntriesRequest
		| EditCodeTextByNameRequest
		| GetCodeInfoByNameRequest
		| GetEmbeddedAudioInfoByIdRequest
		| GetEmbeddedTextureInfoByIdRequest
		| GetEntriesByModelTypeRequest
		| GetExtensionInfoByNameRequest
		| GetGameInfoRequest
		| GetGameObjectInfoByNameRequest
		| GetSoundInfoByNameRequest
		| GetSpriteInfoByNameRequest
		| GetRoomInfoByNameRequest
		| GetTexturePageInfoByIdRequest;
};

/* eslint-disable @typescript-eslint/no-duplicate-type-constituents */
export type AllResults =
	| ReadFileResult
	| SaveDataFileResult
	| DeleteDataFileResult
	| GetDataFileLoadInfoResult
	| ListCodeEntriesResult
	| EditCodeTextByNameResult
	| GetCodeInfoByNameResult
	| GetEmbeddedAudioInfoByIdResult
	| GetEmbeddedTextureInfoByIdResult
	| GetEntriesByModelTypeResult
	| GetExtensionInfoByNameResult
	| GetGameInfoResult
	| GetGameObjectInfoByNameResult
	| GetSoundInfoByNameResult
	| GetSpriteInfoByNameResult
	| GetRoomInfoByNameResult
	| GetTexturePageInfoByIdResult;
/* eslint-enable */

export type SpecificWorkerResponses<FinishedResult extends AllResults> =
	| {
			status: Exclude<
				WorkerStatuses,
				'MESSAGE_FROM_DOTNET' | 'FINISHED' | 'ERROR'
			>;
	  }
	| {
			status: 'MESSAGE_FROM_DOTNET';
			result: string;
	  }
	| {
			status: 'FINISHED';
			result: FinishedResult;
	  }
	| {
			status: 'ERROR';
			errorDetails: string;
			errorStack: string;
			isManagedError: boolean;
	  };

export type AllWorkerResponses = SpecificWorkerResponses<AllResults>;
