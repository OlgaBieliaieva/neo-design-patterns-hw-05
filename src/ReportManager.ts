import { ReportAdapter } from "./ReportAdapter";
import { JsonReportAdapter } from "./JsonReportAdapter";
import { CsvReportAdapter } from "./CsvReportAdapter";
import { XmlReportAdapter } from "./XmlReportAdapter";
import { AnalyzerFacade } from "./AnalyzerFacade";
import * as fs from "fs";
import * as path from "path";

// Високорівневий фасад
export class ReportManager {

    private format: string;

    constructor(format: string) {
        this.format = format.toLowerCase();
    }

    private createAdapter(): ReportAdapter {

        switch (this.format) {

            case 'json':
                return new JsonReportAdapter();

            case 'csv':
                return new CsvReportAdapter();

            case 'xml':
                return new XmlReportAdapter();

            default:
                throw new Error(
                    `Unsupported format: ${this.format}`
                );
        }
    }

    generateReport(targetPath: string): void {

        try {

            const adapter = this.createAdapter();

            const facade =
                new AnalyzerFacade(adapter);

            const report =
                facade.generateReport(targetPath);

            const reportsDir =
                path.join(process.cwd(), 'reports');

            if (!fs.existsSync(reportsDir)) {

                fs.mkdirSync(reportsDir);
            }

            const timestamp =
                new Date()
                    .toISOString()
                    .replace(/:/g, '-');

            const fileName =
                `report-${timestamp}.${this.format}`;

            const outputPath =
                path.join(reportsDir, fileName);

            fs.writeFileSync(
                outputPath,
                report,
                'utf-8'
            );

            console.log(
                `Report generated successfully: ${outputPath}`
            );

        } catch (error) {

            console.error(
                'Failed to generate report:'
            );

            console.error(error);
        }
    }
}
