import fetch from 'node-fetch';

const sendPostRequest = async () => {
    const response = await fetch('http://localhost:5001/api/v1/user', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: 'abi@example.com',
            password: 'securepassword',
            name: 'Abi',
        }),
    });

    const data = await response.json();
    console.log(data);
};

sendPostRequest();