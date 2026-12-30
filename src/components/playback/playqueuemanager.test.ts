import { describe, expect, it } from 'vitest';

import PlayQueueManager from './playqueuemanager';

function item(id: string, playlistItemId: string) {
    return { Id: id, PlaylistItemId: playlistItemId };
}

describe('PlayQueueManager', () => {
    it('stores the source playlist id with the playlist', () => {
        const manager = new PlayQueueManager();
        manager.setPlaylist([ item('a', 'e1'), item('b', 'e2') ], 'playlist1');

        expect(manager.getPlaylistId()).toBe('playlist1');

        manager.reset();

        expect(manager.getPlaylistId()).toBeNull();
    });

    it('clears the source playlist id when the queue is cleared', () => {
        const manager = new PlayQueueManager();
        manager.setPlaylist([ item('a', 'e1'), item('b', 'e2') ], 'playlist1');
        manager.setPlaylistState('e1');
        manager.clearPlaylist(true);

        expect(manager.getPlaylistId()).toBeNull();
    });

    it('returns the following index when the current item is removed', () => {
        const manager = new PlayQueueManager();
        manager.setPlaylist([ item('a', 'e1'), item('b', 'e2'), item('c', 'e3') ], 'playlist1');
        manager.setPlaylistState('e2');

        const result = manager.removeFromPlaylist([ 'e2' ]);

        expect(result).toEqual({
            result: 'removed',
            isCurrentIndex: true,
            nextIndex: 1
        });
        expect(manager.getPlaylist().map(i => i.Id)).toEqual([ 'a', 'c' ]);
    });

    it('returns the last index when the last current item is removed', () => {
        const manager = new PlayQueueManager();
        manager.setPlaylist([ item('a', 'e1'), item('b', 'e2'), item('c', 'e3') ], 'playlist1');
        manager.setPlaylistState('e3');

        const result = manager.removeFromPlaylist([ 'e3' ]);

        expect(result).toEqual({
            result: 'removed',
            isCurrentIndex: true,
            nextIndex: 1
        });
    });
});
