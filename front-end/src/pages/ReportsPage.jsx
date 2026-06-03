import { useEffect, useState } from 'react';
import * as reportApi from '../api/reports';
import EmployeeReportView from '../components/reports/EmployeeReportView';
import Alert from '../components/ui/Alert';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import PageHeader from '../components/ui/PageHeader';
import { downloadBlob, getFilenameFromDisposition } from '../utils/download';
import { getErrorMessage } from '../utils/helpers';

export default function ReportsPage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    reportApi.getEmployeesOnLeave()
      .then(({ data }) => setReport(data))
      .catch((err) => setError(getErrorMessage(err, 'Failed to load report.')))
      .finally(() => setLoading(false));
  }, []);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const response = await reportApi.downloadEmployeeStatusReport({});
      const filename = getFilenameFromDisposition(
        response.headers['content-disposition'],
        'employees-on-leave-report.csv'
      );
      downloadBlob(response.data, filename);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to download report.'));
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="🏖 Employees Currently on Leave"
        description="All employees with status ON LEAVE, grouped by department."
        action={
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="rounded-lg border border-gray-400 bg-white px-4 py-2 text-sm font-medium text-black hover:bg-gray-100 disabled:opacity-50"
          >
            {downloading ? 'Downloading...' : '⬇ Download CSV'}
          </button>
        }
      />

      {error && <div className="mb-4"><Alert message={error} /></div>}
      {loading ? <LoadingSpinner /> : <EmployeeReportView report={report} />}
    </div>
  );
}
