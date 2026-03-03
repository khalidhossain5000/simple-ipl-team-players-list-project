import React from 'react';

const Player = ({ player }) => {
    const{name,image,role}=player
    return (
        <div className=''>
            <div className="bg-blue-300 pt-9 rounded-md shadow-2xl">
                <div className="card-1 text-center ">
                    <img className='w-62 h-62 rounded-md mx-auto' src={image} alt="" />
                    <div className='pb-5 pt-3 bg-[#ffffff] border-t-2 border-blue-600'>
                        <h1 className='text-3xl font-bold text-black mt-3'>{name}</h1>
                        <h3 className='mt-3 text-xl'>{role}</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Player;