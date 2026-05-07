import { getUserById } from '@/app/lib/data';
import React from 'react';

const UserDetailsPage = async ({params}) => {
    const {userId} = await params;
    const user = await getUserById(userId)
    return (
        <div className='border border-blue-600 p-10 text-4xl font-medium text-center m-5 rounded-2xl text-purple-500 w-6/12 mx-auto'>
            <h2>User Details: {user.name}</h2>
        </div>
    );
};

export default UserDetailsPage;