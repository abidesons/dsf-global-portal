import { NextRequest, NextResponse } from 'next/server';
import PDFDocument from 'pdfkit';

interface PDFData {
  name: string;
  passport: string;
  email?: string;
  center?: string;
  date?: string;
  time?: string;
  referenceId?: string;
  company?: string;
  position?: string;
  salary?: string;
  nationality?: string;
}

export async function POST(request: NextRequest) {
  try {
    const { country, data } = await request.json() as { country: string; data: PDFData };

    if (!country || !data) {
      return NextResponse.json({ error: 'Country and data are required' }, { status: 400 });
    }

    const pdfBuffer = await generatePDF(country, data);

    const headers = new Headers();
    headers.set('Content-Type', 'application/pdf');
    headers.set('Content-Disposition', `attachment; filename="DSF_${country}_${data.passport}.pdf"`);
    headers.set('Content-Length', pdfBuffer.length.toString());

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers,
    });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'PDF generation failed' },
      { status: 500 }
    );
  }
}

async function generatePDF(country: string, data: PDFData): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks: Buffer[] = [];

    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    switch (country.toUpperCase()) {
      case 'UAE':
        generateUAEPDF(doc, data);
        break;
      case 'CANADA':
        generateCanadaPDF(doc, data);
        break;
      case 'SINGAPORE':
        generateSingaporePDF(doc, data);
        break;
      case 'GERMANY':
        generateGermanyPDF(doc, data);
        break;
      case 'AUSTRALIA':
        generateAustraliaPDF(doc, data);
        break;
      case 'UK':
        generateUKPDF(doc, data);
        break;
      default:
        generateGenericPDF(doc, data, country);
    }

    doc.end();
  });
}

function addHeader(doc: PDFKit.PDFDocument, title: string, subtitle: string, color: string) {
  doc.rect(0, 0, 595, 120).fill(color);
  doc.fillColor('white').fontSize(22).font('Helvetica-Bold')
    .text(title, 50, 30, { align: 'center', width: 495 });
  doc.fontSize(14).font('Helvetica')
    .text(subtitle, 50, 60, { align: 'center', width: 495 });
  doc.fontSize(10)
    .text('OFFICIAL DOCUMENT - CONFIDENTIAL', 50, 90, { align: 'center', width: 495 });
  doc.fillColor('black');
  doc.moveDown(4);
}

function addField(doc: PDFKit.PDFDocument, label: string, value: string) {
  doc.fontSize(10).font('Helvetica-Bold').fillColor('#333333').text(label + ':', { continued: true });
  doc.font('Helvetica').fillColor('#000000').text('  ' + value);
  doc.moveDown(0.3);
}

function addWatermark(doc: PDFKit.PDFDocument, text: string) {
  doc.save();
  doc.opacity(0.07);
  doc.fontSize(80).font('Helvetica-Bold').fillColor('#003366')
    .text(text, 50, 280, { width: 500, align: 'center' });
  doc.restore();
}

function addFooter(doc: PDFKit.PDFDocument, refId: string) {
  doc.fontSize(8).fillColor('#666666')
    .text(`Reference: ${refId || 'N/A'} | Generated: ${new Date().toISOString()} | DSF Global Portal`, 
      50, 750, { align: 'center', width: 495 });
  doc.rect(50, 745, 495, 0.5).fill('#cccccc');
}

function generateUAEPDF(doc: PDFKit.PDFDocument, data: PDFData) {
  addHeader(doc, 'UNITED ARAB EMIRATES', 'Ministry of Foreign Affairs & International Cooperation', '#00843D');
  addWatermark(doc, 'UAE GOVERNMENT');

  doc.fontSize(14).font('Helvetica-Bold').fillColor('#003366')
    .text('DOCUMENT ATTESTATION CERTIFICATE', { align: 'center' });
  doc.moveDown(0.5);
  doc.rect(50, doc.y, 495, 1).fill('#00843D');
  doc.moveDown(1);

  const attestNo = `MOFA/EXP/2026/${data.passport.slice(0, 7)}`;
  addField(doc, 'Attestation No', attestNo);
  addField(doc, 'Full Name', data.name);
  addField(doc, 'Passport Number', data.passport);
  addField(doc, 'Invited By', data.company || 'Al Maktoum Oil Services LLC');
  addField(doc, 'Position', data.position || 'Technical Specialist');
  addField(doc, 'Appointment Center', data.center || 'Dubai Main Center');
  addField(doc, 'Appointment Date', data.date || 'As Scheduled');
  addField(doc, 'Appointment Time', data.time || 'As Scheduled');
  addField(doc, 'Status', 'CONFIRMED');

  doc.moveDown(1);
  doc.fontSize(9).fillColor('#555555')
    .text('This document is issued by the Ministry of Foreign Affairs and International Cooperation of the United Arab Emirates. It is an official attestation document and must be presented at the appointment center.', { align: 'justify' });

  addFooter(doc, data.referenceId || attestNo);
}

function generateCanadaPDF(doc: PDFKit.PDFDocument, data: PDFData) {
  addHeader(doc, 'GOVERNMENT OF CANADA', 'Immigration, Refugees and Citizenship Canada (IRCC)', '#FF0000');
  addWatermark(doc, 'CANADA');

  doc.fontSize(14).font('Helvetica-Bold').fillColor('#003366')
    .text('APPOINTMENT CONFIRMATION LETTER', { align: 'center' });
  doc.moveDown(0.5);
  doc.rect(50, doc.y, 495, 1).fill('#FF0000');
  doc.moveDown(1);

  const appNo = `IRCC-${Date.now().toString().slice(-8)}`;
  addField(doc, 'Application Number', appNo);
  addField(doc, 'Applicant Name', data.name);
  addField(doc, 'Passport Number', data.passport);
  addField(doc, 'Application Type', 'Express Entry / Work Permit');
  addField(doc, 'Appointment Center', data.center || 'Toronto Visa Application Centre');
  addField(doc, 'Appointment Date', data.date || 'As Scheduled');
  addField(doc, 'Appointment Time', data.time || 'As Scheduled');
  addField(doc, 'Status', 'CONFIRMED');

  doc.moveDown(1);
  doc.fontSize(9).fillColor('#555555')
    .text('This letter confirms your appointment with Immigration, Refugees and Citizenship Canada. Please bring this letter along with all required documents to your appointment.', { align: 'justify' });

  addFooter(doc, data.referenceId || appNo);
}

function generateSingaporePDF(doc: PDFKit.PDFDocument, data: PDFData) {
  addHeader(doc, 'REPUBLIC OF SINGAPORE', 'Ministry of Manpower (MOM)', '#EF3340');
  addWatermark(doc, 'SINGAPORE');

  doc.fontSize(14).font('Helvetica-Bold').fillColor('#003366')
    .text('EMPLOYMENT PASS APPOINTMENT', { align: 'center' });
  doc.moveDown(0.5);
  doc.rect(50, doc.y, 495, 1).fill('#EF3340');
  doc.moveDown(1);

  const passNo = `EP-SG-${Date.now().toString().slice(-8)}`;
  addField(doc, 'Reference Number', passNo);
  addField(doc, 'Applicant Name', data.name);
  addField(doc, 'Passport Number', data.passport);
  addField(doc, 'Pass Type', 'Employment Pass (EP)');
  addField(doc, 'Appointment Center', data.center || 'MOM Services Centre');
  addField(doc, 'Appointment Date', data.date || 'As Scheduled');
  addField(doc, 'Appointment Time', data.time || 'As Scheduled');
  addField(doc, 'Status', 'CONFIRMED');

  doc.moveDown(1);
  doc.fontSize(9).fillColor('#555555')
    .text('This document is issued by the Ministry of Manpower, Singapore. Please present this letter at the MOM Services Centre on your appointment date.', { align: 'justify' });

  addFooter(doc, data.referenceId || passNo);
}

function generateGermanyPDF(doc: PDFKit.PDFDocument, data: PDFData) {
  addHeader(doc, 'BUNDESREPUBLIK DEUTSCHLAND', 'Auswärtiges Amt - Federal Foreign Office', '#000000');
  addWatermark(doc, 'GERMANY');

  doc.fontSize(14).font('Helvetica-Bold').fillColor('#003366')
    .text('VISA APPOINTMENT CONFIRMATION', { align: 'center' });
  doc.moveDown(0.5);
  doc.rect(50, doc.y, 495, 1).fill('#FFCC00');
  doc.moveDown(1);

  const visaNo = `DE-VISA-${Date.now().toString().slice(-8)}`;
  addField(doc, 'Reference Number', visaNo);
  addField(doc, 'Applicant Name', data.name);
  addField(doc, 'Passport Number', data.passport);
  addField(doc, 'Visa Type', 'Job Seeker / Work Visa');
  addField(doc, 'Appointment Center', data.center || 'German Embassy');
  addField(doc, 'Appointment Date', data.date || 'As Scheduled');
  addField(doc, 'Appointment Time', data.time || 'As Scheduled');
  addField(doc, 'Status', 'BESTÄTIGT (CONFIRMED)');

  doc.moveDown(1);
  doc.fontSize(9).fillColor('#555555')
    .text('Diese Bestätigung wurde vom Auswärtigen Amt der Bundesrepublik Deutschland ausgestellt. Bitte bringen Sie dieses Dokument zu Ihrem Termin mit. / This confirmation was issued by the Federal Foreign Office of Germany.', { align: 'justify' });

  addFooter(doc, data.referenceId || visaNo);
}

function generateAustraliaPDF(doc: PDFKit.PDFDocument, data: PDFData) {
  addHeader(doc, 'COMMONWEALTH OF AUSTRALIA', 'Department of Home Affairs', '#00008B');
  addWatermark(doc, 'AUSTRALIA');

  doc.fontSize(14).font('Helvetica-Bold').fillColor('#003366')
    .text('VISA APPLICATION APPOINTMENT', { align: 'center' });
  doc.moveDown(0.5);
  doc.rect(50, doc.y, 495, 1).fill('#FFCD00');
  doc.moveDown(1);

  const appNo = `AUS-DHA-${Date.now().toString().slice(-8)}`;
  addField(doc, 'Application Number', appNo);
  addField(doc, 'Applicant Name', data.name);
  addField(doc, 'Passport Number', data.passport);
  addField(doc, 'Visa Subclass', '482 Temporary Skill Shortage');
  addField(doc, 'Appointment Center', data.center || 'Sydney Visa Application Centre');
  addField(doc, 'Appointment Date', data.date || 'As Scheduled');
  addField(doc, 'Appointment Time', data.time || 'As Scheduled');
  addField(doc, 'Status', 'CONFIRMED');

  doc.moveDown(1);
  doc.fontSize(9).fillColor('#555555')
    .text('This document is issued by the Department of Home Affairs, Commonwealth of Australia. Please present this letter at your appointment along with all required supporting documents.', { align: 'justify' });

  addFooter(doc, data.referenceId || appNo);
}

function generateUKPDF(doc: PDFKit.PDFDocument, data: PDFData) {
  addHeader(doc, 'UNITED KINGDOM', 'UK Visas and Immigration (UKVI)', '#012169');
  addWatermark(doc, 'UK GOVERNMENT');

  doc.fontSize(14).font('Helvetica-Bold').fillColor('#003366')
    .text('VISA APPLICATION APPOINTMENT LETTER', { align: 'center' });
  doc.moveDown(0.5);
  doc.rect(50, doc.y, 495, 1).fill('#CE1126');
  doc.moveDown(1);

  const gwfNo = `GWF${Date.now().toString().slice(-10)}`;
  addField(doc, 'GWF Reference', gwfNo);
  addField(doc, 'Applicant Name', data.name);
  addField(doc, 'Passport Number', data.passport);
  addField(doc, 'Visa Category', 'Skilled Worker Visa');
  addField(doc, 'Appointment Center', data.center || 'London Visa Application Centre');
  addField(doc, 'Appointment Date', data.date || 'As Scheduled');
  addField(doc, 'Appointment Time', data.time || 'As Scheduled');
  addField(doc, 'Status', 'CONFIRMED');

  doc.moveDown(1);
  doc.fontSize(9).fillColor('#555555')
    .text('This letter is issued by UK Visas and Immigration. You must bring this letter to your appointment at the Visa Application Centre. Failure to present this letter may result in your appointment being cancelled.', { align: 'justify' });

  addFooter(doc, data.referenceId || gwfNo);
}

function generateGenericPDF(doc: PDFKit.PDFDocument, data: PDFData, country: string) {
  addHeader(doc, country.toUpperCase(), 'DSF Global Portal - Official Document', '#003366');
  addWatermark(doc, 'OFFICIAL');

  doc.fontSize(14).font('Helvetica-Bold').fillColor('#003366')
    .text('APPOINTMENT CONFIRMATION', { align: 'center' });
  doc.moveDown(1);

  addField(doc, 'Full Name', data.name);
  addField(doc, 'Passport Number', data.passport);
  addField(doc, 'Country', country);
  addField(doc, 'Appointment Center', data.center || 'Main Center');
  addField(doc, 'Date', data.date || 'As Scheduled');
  addField(doc, 'Time', data.time || 'As Scheduled');
  addField(doc, 'Status', 'CONFIRMED');

  addFooter(doc, data.referenceId || 'N/A');
}
