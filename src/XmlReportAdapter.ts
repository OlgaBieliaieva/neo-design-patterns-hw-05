import { ReportAdapter } from './ReportAdapter';
import { DirectoryReport } from './DirectoryReport';

export class XmlReportAdapter implements ReportAdapter {

    export(report: DirectoryReport): string {

        let xml =
`<?xml version="1.0" encoding="UTF-8"?>
<report>
  <files>${report.files}</files>
  <directories>${report.directories}</directories>
  <totalSize>${report.totalSize}</totalSize>
  <extensions>
`;

        for (const [extension, count] of Object.entries(report.extensions)) {

            xml += `    <extension name="${extension}" count="${count}"/>\n`;
        }

        xml +=
`  </extensions>
</report>`;

        return xml;
    }
}
