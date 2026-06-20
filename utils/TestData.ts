export class TestData {

    static getUserData() {

        const random = Date.now();

        return {
            firstName: 'Udit',
            lastName: 'Rastogi',
            street: 'Sector 62',
            city: 'Noida',
            state: 'UP',
            zipCode: '201301',
            phone: '9876543210',
            ssn: `${random}`,
            username: `user${random}`,
            password: 'Password@123'
        };
    }
}