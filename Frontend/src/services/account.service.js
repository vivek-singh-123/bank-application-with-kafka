import api from './api';

const getBalance = () =>
  api.get('/api/accounts/balance').then(res => res.data);

const deposit = (amount) =>
  api
    .post('/api/accounts/deposit', { amount })
    .then(res => res.data);

const withdraw = (amount) =>
  api
    .post('/api/accounts/withdraw', { amount })
    .then(res => res.data);

const transfer = (toUsername, amount) =>
  api
    .post('/api/accounts/transfer', { toUsername, amount })
    .then(res => res.data);

const getTransactions = (page = 0, size = 10) =>
  api
    .get('/api/accounts/transactions', { params: { page, size } })
    .then(res => res.data);

export default {
  getBalance,
  deposit,
  withdraw,
  transfer,
  getTransactions,
};
