import React, { use } from 'react';
import Player from './Player';
import SingleTeamDetails from '../single-team-details-individ-card-view/SingleTeamDetails';

const Players = ({allPlayersPromise}) => {
    const players=use(allPlayersPromise)

    return (
        <div className='grid grid-cols-5 py-12 gap-6 container mx-auto'>
            {
                players.map((player)=><Player
                player={player}
                key={player.id}
                ></Player>)
            }

            {
                players.map((player)=><SingleTeamDetails
                player={player}
                ></SingleTeamDetails>)
            }
        </div>
    );
};

export default Players;