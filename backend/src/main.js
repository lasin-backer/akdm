// With the name of ALLAH, the most gracious, the most merciful
const express = require('express');
const { initDbConnection } = require('./service/db.service');
const bodyParser = require('body-parser');
require('dotenv').config();
const app = express();

const PORT = process.env.PORT || 3000;
app.use(bodyParser.json());
app.use(express.json());

app.get('/',
    //M1
    (req,res, next) => {
       next();
    },
    (req, res) => {
        res.send('Server is running');
    });

app.use('/addresses', require('./modules/address/address.route'));
app.use('/person', require('./modules/person/person.route'));
app.use('/occupation', require('./modules/occupation/occupation.route'));
app.use('/contacts', require('./modules/contacts/contact.route'));
app.use('/degree', require('./modules/degree/degree.route'));
app.use('/family', require('./modules/family/family.route'));
app.use('/vehicle', require('./modules/vehicle/vehicle.route'));
app.listen(PORT, async () => {
    await initDbConnection()
    console.log(`Server listening on port ${PORT}`);
});