import api from './client';

export const getEmployeesOnLeave = () =>
  api.get('/api/reports/employees-on-leave');

export const downloadEmployeeStatusReport = (params) =>
  api.get('/api/reports/employees/download', {
    params,
    responseType: 'blob'
  });
