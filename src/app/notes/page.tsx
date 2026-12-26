import { getGoogleDocContent } from '@/lib/sheets';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

// TODO: Replace with your actual Google Doc ID
const DOCUMENT_ID = '1PPjg0gov0Ma9Hr29yNLMCcy6dgKfx1ovYNRW4xpQ0uw';

// A simple component to render Google Doc content
const DocRenderer = ({ content }: { content: any }) => {
  if (!content || !content.body || !content.body.content) {
    return <p>Document is empty or could not be loaded.</p>;
  }

  return (
    <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl mx-auto">
      {content.body.content.map((element: any, index: number) => {
        if (element.paragraph) {
          const styleType = element.paragraph.paragraphStyle?.namedStyleType;
          const textElements = element.paragraph.elements
            .map((el: any, i: number) => {
              if (el.textRun) {
                const textStyle = el.textRun.textStyle;
                let content = <>{el.textRun.content}</>;
                if (textStyle?.bold) content = <b>{content}</b>;
                if (textStyle?.italic) content = <i>{content}</i>;
                if (textStyle?.underline) content = <u>{content}</u>;
                if (textStyle?.link)
                  return (
                    <a
                      href={textStyle.link.url}
                      key={i}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      {content}
                    </a>
                  );
                return <span key={i}>{content}</span>;
              }
              return null;
            })
            .filter(Boolean);

          if (styleType === 'TITLE') {
            return (
              <h1 key={index} className="text-4xl font-bold mb-4 mt-6 border-b pb-2">
                {textElements}
              </h1>
            );
          }
          if (styleType === 'HEADING_1') {
            return (
              <h1 key={index} className="text-3xl font-bold mb-3 mt-5 border-b pb-2">
                {textElements}
              </h1>
            );
          }
          if (styleType === 'HEADING_2') {
            return (
              <h2 key={index} className="text-2xl font-bold mb-3 mt-4">
                {textElements}
              </h2>
            );
          }
          if (styleType === 'HEADING_3') {
            return (
              <h3 key={index} className="text-xl font-bold mb-2 mt-3">
                {textElements}
              </h3>
            );
          }

          return (
            <p key={index} className="mb-4 leading-relaxed">
              {textElements}
            </p>
          );
        }
        return null;
      })}
    </div>
  );
};

// Appended static section: The Unusual Billionaires summary & Screener.in method
const UnusualBillionairesSection = () => {
  return (
    <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl mx-auto mt-12 pt-8 border-t">
      <h2 className="text-2xl font-bold mb-3 mt-4">
        Summary of <em>The Unusual Billionaires</em> (Saurabh Mukherjea)
      </h2>
      <p className="mb-4 leading-relaxed">
        <em>The Unusual Billionaires</em> explores why a tiny fraction of Indian companies compound
        wealth dramatically over decades—and how investors can identify them systematically rather
        than relying on market hype.
      </p>

      <h3 className="text-xl font-bold mb-2 mt-3">Core Ideas</h3>
      <ol className="list-decimal list-inside space-y-2 mb-6">
        <li>
          <strong>The Coffee Can Portfolio (CCP) Philosophy:</strong> Inspired by Robert Kirby’s
          “buy and forget” concept, the approach selects high-quality businesses and holds them for
          a decade or more. Long holding periods reduce trading friction, taxes, and behavioral
          mistakes (like market timing).
        </li>
        <li>
          <strong>Consistency Beats Peaks:</strong> Mukherjea argues that greatness is better
          measured by sustained compounding across full economic cycles (10+ years) rather than
          one-off spikes.
        </li>
        <li>
          <strong>The Quantitative Filter (Non-Financials):</strong>
          <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
            <li>Minimum scale: Market cap ≥ ₹100 crore (to filter out micro/illiquid names)</li>
            <li>
              <strong>Revenue growth ≥ 10%</strong> consistently over 10 years
            </li>
            <li>
              <strong>ROCE ≥ 15%</strong> consistently over 10 years (roughly above the cost of
              capital so value is genuinely created)
            </li>
          </ul>
        </li>
        <li>
          <strong>Financial Services Filter:</strong> Banks/NBFCs are evaluated separately using{' '}
          <strong>loan growth</strong> and <strong>ROE</strong> thresholds (commonly 15%+ over a
          decade) rather than ROCE.
        </li>
        <li>
          <strong>Qualitative Moats &amp; Governance:</strong> Numbers are only the starting
          screen. Surviving franchises typically share:
          <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
            <li>
              Obsessive focus on the core business (avoiding unrelated capital-draining
              diversification)
            </li>
            <li>Deep distribution/supply-chain architecture, brand trust, or switching costs</li>
            <li>Clean accounting, capital discipline, and strong succession/talent systems</li>
          </ul>
        </li>
      </ol>

      <h2 className="text-2xl font-bold mb-3 mt-6 border-t pt-6">
        How to Screen for It on Screener.in
      </h2>
      <ol className="list-decimal list-inside space-y-3">
        <li>
          Log in to <strong>Screener.in</strong> and click{' '}
          <strong>Screens → Create new screen</strong>.
        </li>
        <li>
          Paste a baseline query in the <strong>Query</strong> box (note: standard Screener ratios
          measure <em>CAGR/averages</em>, whereas the book’s strictest rule requires{' '}
          <em>every single year</em> in the 10-year window to pass—so treat the screen as a
          shortlist, then inspect annual tables):
          <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-mono mt-2">
            <code>{`Market Capitalization > 100 AND
Sales growth 10Years > 10 AND
Average return on capital employed 10Years > 15 AND
ROCE > 15`}</code>
          </pre>
        </li>
        <li>
          <strong>Optional hygiene filters</strong> (to trim cyclical/accounting noise before manual
          review):
          <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-mono mt-2">
            <code>{`Debt to equity < 1 AND
OPM 5Years > 10`}</code>
          </pre>
        </li>
        <li>
          <strong>Separate screen for Banks / NBFCs</strong> (since ROCE/sales-growth screens
          distort financials):
          <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-mono mt-2">
            <code>{`Market Capitalization > 1000 AND
ROE > 15 AND
Profit growth 10Years > 15`}</code>
          </pre>
        </li>
        <li>
          <strong>Manual Verification (Crucial Step):</strong>
          <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
            <li>
              Open each shortlisted company’s <strong>Pros &amp; Cons</strong>,{' '}
              <strong>Profit &amp; Loss</strong> (check year-by-year sales rather than just 10Y
              CAGR), <strong>Balance Sheet</strong> (contingent liabilities, receivables, debt), and{' '}
              <strong>Cash Flow</strong> (operating cash flow vs. net profit).
            </li>
            <li>
              Check <strong>Shareholding Pattern</strong> (promoter pledging, governance red flags)
              and read recent annual reports/concalls to verify whether the moat is widening or
              maturing.
            </li>
          </ul>
        </li>
      </ol>
    </div>
  );
};

// Appended static section: Multibagger Stocks summary & Screener.in queries
const MultibaggerStocksSection = () => {
  return (
    <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-xl mx-auto mt-12 pt-8 border-t">
      <h2 className="text-2xl font-bold mb-3 mt-4">
        Summary of <em>Multibagger Stocks</em> (Prasenjit Paul)
      </h2>
      <p className="mb-4 leading-relaxed">
        <em>Multibagger Stocks: How to Multiply Wealth in the Share Market</em> argues that only
        fundamentally strong companies can multiply wealth many times over. This summary draws on
        the publisher’s description and a reader’s chapter notes, not the full book.
      </p>

      <h3 className="text-xl font-bold mb-2 mt-3">Core Ideas</h3>
      <ol className="list-decimal list-inside space-y-2 mb-6">
        <li>
          <strong>Two Engines of Return:</strong> Earnings growth combined with a rising PE ratio.
          Expanding margins matter more than sales growth, helped by pricing power, backward
          integration and industry tailwinds.
        </li>
        <li>
          <strong>Where to Look:</strong> Micro and small caps with a low base, a large opportunity
          and little institutional ownership. SME IPOs are one source of ideas.
        </li>
        <li>
          <strong>What to Avoid:</strong>
          <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
            <li>High or rising debt and volatile margins</li>
            <li>Weak or falling promoter holding, and pledged shares</li>
            <li>Cyclical or hard-to-understand businesses, and social media hype</li>
          </ul>
        </li>
        <li>
          <strong>When to Sell:</strong> When the PE becomes excessive or your original reasons no
          longer hold, not just because the price fell. Don’t average down.
        </li>
      </ol>

      <h2 className="text-2xl font-bold mb-3 mt-6 border-t pt-6">
        Screener.in Queries for <em>Multibagger Stocks</em>
      </h2>
      <p className="mb-4 leading-relaxed">
        These queries are an interpretation of the book’s ideas, not formulas from the book. Adjust
        the growth and valuation cut-offs as needed.
      </p>
      <ol className="list-decimal list-inside space-y-3">
        <li>
          <strong>Core quality filter:</strong>
          <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-mono mt-2">
            <code>{`Market Capitalization < 5000 AND
Debt to equity < 0.3 AND
Promoter holding > 50 AND
Pledged percentage = 0 AND
Return on equity > 12 AND
Return on capital employed > 12 AND
Cash from operations last year > 0`}</code>
          </pre>
        </li>
        <li>
          <strong>Margin expansion (the main trigger):</strong>
          <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-mono mt-2">
            <code>{`Market Capitalization < 5000 AND
OPM last year > OPM preceding year AND
NPM last year > NPM preceding year AND
OPM last year > OPM 5Year AND
Profit growth 3Years > 15 AND
Debt to equity < 0.3 AND
Promoter holding > 50 AND
Pledged percentage = 0`}</code>
          </pre>
        </li>
        <li>
          <strong>Early-stage micro caps:</strong>
          <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-mono mt-2">
            <code>{`Market Capitalization < 500 AND
Sales growth 3Years > 15 AND
Profit growth 3Years > 20 AND
Debt to equity < 0.3 AND
Promoter holding > 50 AND
Pledged percentage = 0 AND
Change in promoter holding 3Years >= 0 AND
Return on capital employed > 15`}</code>
          </pre>
        </li>
        <li>
          <strong>Room for PE expansion:</strong>
          <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm font-mono mt-2">
            <code>{`Price to Earning < Industry PE AND
Price to Earning > 0 AND
Profit growth 3Years > 20 AND
OPM last year > OPM preceding year AND
Debt to equity < 0.3 AND
Promoter holding > 50 AND
Pledged percentage = 0 AND
Up from 52w low > 20`}</code>
          </pre>
        </li>
        <li>
          <strong>Manual Verification (Crucial Step):</strong>
          <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
            <li>
              A screener can’t judge moat, pricing power, entry barriers or cyclicality, so read
              the <strong>annual reports</strong>.
            </li>
            <li>
              Check that <strong>operating cash flow</strong> has been positive over several years,
              and watch for profits inflated just before an IPO.
            </li>
            <li>
              For <strong>Banks / NBFCs</strong>, drop the debt filter and assess them separately.
            </li>
            <li>
              Small caps can be illiquid and fall sharply, so treat results as a research
              shortlist, not a buy list.
            </li>
          </ul>
        </li>
      </ol>
    </div>
  );
};

export default async function IndianStockScreeningStrategyDocPage() {
  let docContent;
  let error;

  try {
    if (DOCUMENT_ID === 'YOUR_DOCUMENT_ID_HERE') {
      throw new Error(
        'Please replace "YOUR_DOCUMENT_ID_HERE" with your actual Google Doc ID in src/app/notes/page.tsx.'
      );
    }
    docContent = await getGoogleDocContent(DOCUMENT_ID);
  } catch (e: any) {
    error = e.message;
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Indian Stock Screening Strategy Doc</CardTitle>
          <CardDescription>
            This is a read-only view of your Google Doc. Editing is not yet supported.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-white p-8 md:p-12 lg:p-16 rounded-lg shadow-inner border min-h-[80vh]">
            {error ? (
              <div className="text-destructive">
                <p className="font-bold text-lg">Failed to load document:</p>
                <p className="mt-2">{error}</p>
                <div className="mt-6 text-sm text-foreground bg-muted p-4 rounded-md">
                  <p className="font-semibold">To fix this:</p>
                  <ol className="list-decimal list-inside mt-2 space-y-1">
                    <li>
                      Make sure you have replaced the placeholder Document ID in the file:{' '}
                      <code className="bg-background p-1 rounded font-mono text-xs">
                        src/app/notes/page.tsx
                      </code>
                    </li>
                    <li>
                      Share your Google Doc with the service account email below, giving it at least
                      "Viewer" permissions.
                    </li>
                  </ol>
                  <p className="mt-4">
                    Service Account Email:{' '}
                    <code className="bg-background p-1 rounded font-mono text-xs">
                      {process.env.GOOGLE_SHEETS_CLIENT_EMAIL}
                    </code>
                  </p>
                </div>
              </div>
            ) : (
              <DocRenderer content={docContent} />
            )}

            <UnusualBillionairesSection />
            <MultibaggerStocksSection />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}