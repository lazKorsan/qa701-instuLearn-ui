import * as fs from 'fs';
import * as path from 'path';
import { Page } from '@playwright/test';
import { LoggerHelper } from './LoggerHelper';

export class SnapshotHelper {
    private static baseDir = path.join(process.cwd(), 'snapshots');

    static async savePageHtml(page: Page, pageName: string): Promise<void> {
        const htmlDir = path.join(this.baseDir, 'html');
        if (!fs.existsSync(htmlDir)) {
            fs.mkdirSync(htmlDir, { recursive: true });
        }

        // Sayfanın ağ isteklerinin bitmesini bekler (tam HTML için)
        await page.waitForLoadState('domcontentloaded');
        const htmlContent = await page.content();

        const safeName = pageName.replace(/[^a-zA-Z0-9_-]/g, '_');
        const filePath = path.join(htmlDir, `${safeName}.html`);

        fs.writeFileSync(filePath, htmlContent, 'utf-8');
        LoggerHelper.logInfo(`HTML Snapshot kaydedildi: ${filePath}`);
    }

    static enableApiCapture(page: Page): void {
        const apiDir = path.join(this.baseDir, 'api');
        if (!fs.existsSync(apiDir)) {
            fs.mkdirSync(apiDir, { recursive: true });
        }

        page.on('response', async (response) => {
            const contentType = response.headers()['content-type'] || '';
            const url = response.url();

            if (url.includes('instulearn.com') && contentType.includes('application/json')) {
                try {
                    const jsonBody = await response.json();
                    const urlPath = new URL(url).pathname.replace(/\//g, '_') || 'root';
                    const fileName = `${response.request().method()}${urlPath}_${response.status()}.json`;
                    const fullPath = path.join(apiDir, fileName);

                    fs.writeFileSync(fullPath, JSON.stringify(jsonBody, null, 2), 'utf-8');
                    LoggerHelper.logInfo(`API JSON yakalandi: ${fileName}`);
                } catch {
                    // Boş body veya JSON olmayan yanıtları atla
                }
            }
        });
    }
}