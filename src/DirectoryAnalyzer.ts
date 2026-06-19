import * as fs from 'fs';
import * as path from 'path';
import { DirectoryReport } from './DirectoryReport';

// Виконує рекурсивний аналіз файлової системи.
export class DirectoryAnalyzer {

    analyze(dirPath: string): DirectoryReport {

        const report: DirectoryReport = {
            files: 0,
            directories: 0,
            totalSize: 0,
            extensions: {}
        };

        this.scanDirectory(dirPath, report);

        return report;
    }

    private scanDirectory(
        currentPath: string,
        report: DirectoryReport
    ): void {

        const items = fs.readdirSync(currentPath);

        for (const item of items) {

            const fullPath = path.join(currentPath, item);
            const stats = fs.statSync(fullPath);

            if (stats.isDirectory()) {

                report.directories++;

                this.scanDirectory(fullPath, report);

            } else {

                report.files++;

                report.totalSize += stats.size;

                const extension =
                    path.extname(item) || '[no-extension]';

                report.extensions[extension] =
                    (report.extensions[extension] || 0) + 1;
            }
        }
    }
}
