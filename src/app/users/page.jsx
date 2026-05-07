import React from 'react';
import { getUser } from '../lib/data';
import UsersTable from '@/component/UsersTable';

const UserPage = async () => {
    const users = await getUser();
    return (
        <div>
            <h1 className='text-4xl text-purple-500 p-10 text-center'>User Management____{users.length}</h1>
            <UsersTable users={users}></UsersTable>
        </div>
    );
};

export default UserPage;