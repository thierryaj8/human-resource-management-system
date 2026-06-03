const Employee = require('../model/Employee');

const reportController = {};

function buildEmployeeFilter({ startDate, endDate }) {
    const filter = { EmpStatus: 'ON LEAVE' };

    if (startDate || endDate) {
        filter.EmpHireDate = {};
        if (startDate) {
            filter.EmpHireDate.$gte = new Date(startDate);
        }
        if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            filter.EmpHireDate.$lte = end;
        }
    }

    return filter;
}

async function fetchReportEmployees(query) {
    return Employee.find(buildEmployeeFilter(query))
        .populate('DepartName')
        .populate('posName')
        .sort({ EmpHireDate: -1, EmpFirstName: 1, EmpLatName: 1 });
}

function groupByDepartment(employees) {
    const departmentMap = new Map();

    for (const employee of employees) {
        const deptKey = employee.DepartName?._id?.toString() || 'unassigned';

        if (!departmentMap.has(deptKey)) {
            departmentMap.set(deptKey, {
                department: employee.DepartName || { DepartName: 'Unassigned' },
                count: 0,
                employees: []
            });
        }

        const group = departmentMap.get(deptKey);
        group.count += 1;
        group.employees.push(employee);
    }

    return Array.from(departmentMap.values()).sort((a, b) =>
        (a.department.DepartName || '').localeCompare(b.department.DepartName || '')
    );
}

function buildReportPayload(employees, query) {
    const departments = groupByDepartment(employees);

    return {
        reportTitle: 'Employees on Leave by Department',
        generatedAt: new Date().toISOString(),
        filters: {
            status: 'ON LEAVE',
            startDate: query.startDate || null,
            endDate: query.endDate || null
        },
        totalEmployees: employees.length,
        totalOnLeave: employees.length,
        totalDepartments: departments.length,
        employees,
        departments
    };
}

function employeesToCsv(employees) {
    const headers = [
        'First Name',
        'Last Name',
        'Gender',
        'Email',
        'Telephone',
        'Department',
        'Position',
        'Status',
        'Hire Date',
        'Date of Birth',
        'Address'
    ];

    const escape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
    const formatDate = (value) => (value ? new Date(value).toISOString().slice(0, 10) : '');

    const rows = employees.map((employee) => [
        employee.EmpFirstName,
        employee.EmpLatName,
        employee.EmpGender,
        employee.EmpEmail,
        employee.EmpTelephone,
        employee.DepartName?.DepartName || '',
        employee.posName?.posName || '',
        employee.EmpStatus,
        formatDate(employee.EmpHireDate),
        formatDate(employee.EmpDateOfBirth),
        employee.EmpAddress
    ]);

    return [headers, ...rows].map((row) => row.map(escape).join(',')).join('\n');
}

reportController.getEmployeesOnLeaveByDepartment = async (req, res) => {
    try {
        const employees = await fetchReportEmployees({ status: 'ON LEAVE' });
        const departments = groupByDepartment(employees);

        res.status(200).json({
            reportTitle: 'Employees on Leave by Department',
            generatedAt: new Date().toISOString(),
            totalOnLeave: employees.length,
            totalDepartments: departments.length,
            departments
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

reportController.getEmployeeStatusReport = async (req, res) => {
    try {
        const employees = await fetchReportEmployees(req.query);
        res.status(200).json(buildReportPayload(employees, req.query));
    } catch (err) {
        res.status(err.statusCode || 500).json({ message: err.message || 'Server error' });
    }
};

reportController.downloadEmployeeStatusReport = async (req, res) => {
    try {
        const employees = await fetchReportEmployees(req.query);
        const csv = employeesToCsv(employees);
        const filename = `employees-on-leave-report-${Date.now()}.csv`;

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        res.status(200).send(csv);
    } catch (err) {
        res.status(err.statusCode || 500).json({ message: err.message || 'Server error' });
    }
};

module.exports = reportController;
