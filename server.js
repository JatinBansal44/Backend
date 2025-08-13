const express = require('express');
const app = express();
app.use(express.json());

const applcationSuccessfull = require('./routes/ApplicationSuccessfull');
const fixedDepositApplication = require('./routes/FixedDepositApplication');
const fixedDepositSchemes = require('./routes/FixedDepositSchemes');
const fixedDepositSummary = require('./routes/FixedDepositSummary');
const intrestPayoutOption = require('./routes/InterestPayoutOption');
const maturityAction = require('./routes/MaturityAction');
const maturityCreditDetails = require('./routes/MaturityCreditDetails');
const nomineeDetails = require('./routes/NomineeDetails');
const paymentSentLink = require('./routes/PaymentSentLink');

app.use('/api/applicationSuccessfull',applcationSuccessfull);
app.use('/api/fixedDepostApplication',fixedDepositApplication);
app.use('/api/fixedDepositSchemes',fixedDepositSchemes);
app.use('/api/fixedDepositSummary',fixedDepositSummary);
app.use('/api/intrestPayoutOption',intrestPayoutOption);
app.use('/api/maturityAction',maturityAction);
app.use('/api/maturityCreditDetails',maturityCreditDetails);
app.use('/api/nomineeDetails',nomineeDetails);
app.use('/api/paymentSentLink',paymentSentLink);
app.get('/',(req,res)=>{
    res.send('API is running');
});

const PORT = 3000;
app.listen(PORT,()=>{
    console.log(`server started on ${PORT}`);
    
});