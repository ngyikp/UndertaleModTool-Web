import {Stack} from '@mantine/core';
import {queryOptions, useSuspenseQuery} from '@tanstack/react-query';
import {
	createFileRoute,
	Link,
	Outlet,
	useChildMatches,
} from '@tanstack/react-router';

import DocumentTitle from '../../common/DocumentTitle';
import getSortableListItemLinkProps from '../../common/getSortableListItemLinkProps';
import SidebarAndContentView from '../../common/SidebarAndContentView';
import SortableList from '../../common/SortableList';
import {getEntriesByModelType} from '../../messages/getEntriesByModelType';
import {ModelType} from '../../types/ModelType';

const roomsQueryOptions = queryOptions({
	queryKey: ['rooms'],
	queryFn() {
		return getEntriesByModelType(ModelType.Rooms);
	},
});

function Rooms() {
	const {data} = useSuspenseQuery(roomsQueryOptions);

	const onIndexPage = useChildMatches().length === 0;

	return (
		<Stack>
			<DocumentTitle text="Rooms" />

			<SidebarAndContentView
				onIndexPage={onIndexPage}
				content={<Outlet />}
				sidebar={
					<SortableList
						id="rooms"
						emptyListMessage="This game has no rooms."
						list={data.list}
						onIndexPage={onIndexPage}
						render={({text, searchHighlight}) => {
							return (
								<Link
									to="/rooms/$name"
									params={{name: text}}
									{...getSortableListItemLinkProps(text, searchHighlight)}
								/>
							);
						}}
					/>
				}
			/>
		</Stack>
	);
}

export const Route = createFileRoute('/_app/rooms')({
	component: Rooms,
	loader: ({context}) => context.queryClient.query(roomsQueryOptions),
});
