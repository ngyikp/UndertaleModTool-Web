import {queryOptions, useSuspenseQuery} from '@tanstack/react-query';
import {createFileRoute, useParams} from '@tanstack/react-router';

import ContentViewAlert from '../../common/ContentViewAlert';
import ContentViewLoading from '../../common/ContentViewLoading';
import ContentViewWithPadding from '../../common/ContentViewWithPadding';
import DocumentTitle from '../../common/DocumentTitle';
import TitleWithId from '../../common/TitleWithId';
import {getRoomInfoByName} from '../../messages/getRoomInfoByName';
import {ManagedErrorFromDotNet} from '../../worker/ManagedErrorFromDotNet';

const roomByNameQueryOptions = (name: string) =>
	queryOptions({
		queryKey: ['rooms', name],
		queryFn() {
			return getRoomInfoByName(name);
		},
	});

function RouteComponent() {
	const name = useParams({
		from: '/_app/rooms/$name',
		select: (params) => params.name,
	});

	const {data} = useSuspenseQuery(roomByNameQueryOptions(name));
	const {Id: id, Width: width, Height: height, Persistent: persistent} = data;

	return (
		<ContentViewWithPadding>
			<DocumentTitle text={[name, 'Rooms']} />

			<TitleWithId id={id} name={name} />

			<p>
				Size: {width}x{height}
			</p>

			<p>Persistent: {persistent ? 'Yes' : 'No'}</p>
		</ContentViewWithPadding>
	);
}

export const Route = createFileRoute('/_app/rooms/$name')({
	component: RouteComponent,
	loader: ({context, params}) =>
		context.queryClient.query(roomByNameQueryOptions(params.name)),
	errorComponent({error}) {
		if (error instanceof ManagedErrorFromDotNet) {
			if (error.message.startsWith('ArgumentOutOfRange_IndexMustBeLess')) {
				return <ContentViewAlert title="This room does not exist." />;
			}
		}

		return <ContentViewAlert error={error} />;
	},
	pendingComponent: () => <ContentViewLoading text="Loading room..." />,
});
