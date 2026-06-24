import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeftRight,
  BarChart3,
  Building2,
  Calendar,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Leaf,
  Lightbulb,
  QrCode,
  ReceiptText,
  Sparkles,
  Wallet,
  Zap
} from "lucide-react";

const bill = {
  company: 'Associação dos Consumidores de Energia Resolve',
  cnpj: '55.662.162/0001-87',
  companyAddress: 'Av. Doutor Antônio Gomes de Barros, 625 - Jatiúca - Maceió AL',
  customer: 'ÁLVARO DANTAS',
  cpf: '09166253462',
  address: 'AV EMPR CARLOS DA SILVA NOGUEIRA, 410',
  district: 'JATIÚCA - MACEIÓ-AL',
  zipCode: '57036-540',
  issueDate: '09/06/2026',
  reference: '05/2026',
  installation: '3003782343',
  dueDate: '15/06/26',
  amountDue: 362.13,
  previousReading: '28/04',
  currentReading: '28/05',
  nextReading: '27/06',
  consumption: 419,
  compensatedEnergy: 389,
  energyRate: 1.14,
  flagRate: 0.02367,
  publicLighting: 66.15,
  otherCharges: 9.92,
  lateFees: 0,
  withoutResolveTotal: 553.73,
  resolveTotal: 362.13,
  equatorialTotal: 101.06,
  withResolveTotal: 463.19,
  discountPercent: 20,
  monthlySavings: 90.53,
  accumulatedSavings: 1141.54,
  energyBalance: 0,
  documentNumber: '56621620188842053',
  barcode: '40390000075566216201988842053014314780000036213'
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

const withoutResolveRows = [
  ['Energia Elétrica', `${bill.consumption}kWh`, `R$ ${bill.energyRate.toFixed(5).replace('.', ',')}`, formatCurrency(477.66)],
  ['Iluminação Pública (R$)', '-', '-', formatCurrency(bill.publicLighting)],
  ['Multas e Juros', '-', '-', formatCurrency(bill.lateFees)],
  ['Demais cobranças Equatorial (R$)', '-', '-', formatCurrency(bill.otherCharges)]
];

const withResolveRows = [
  ['Energia compensada', `${bill.compensatedEnergy}kWh`, `R$ ${bill.energyRate.toFixed(5).replace('.', ',')}`, formatCurrency(443.46)],
  ['Bandeira compensada', `${bill.compensatedEnergy}kWh`, `R$ ${bill.flagRate.toFixed(5).replace('.', ',')}`, formatCurrency(9.21)]
];

function ResolveLogo() {
  return (
    <div className="leading-none">
      <div className="flex items-center gap-2">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#4fb400] text-white shadow-sm">
          <Zap className="h-8 w-8" />
        </div>
        <div>
          <div className="text-5xl font-black tracking-tighter text-zinc-600">RESOLVE</div>
          <div className="mt-1 grid grid-cols-4 gap-1">
            <span className="h-1.5 rounded-full bg-[#ffc400]" />
            <span className="h-1.5 rounded-full bg-[#4fb400]" />
            <span className="h-1.5 rounded-full bg-[#12a7c8]" />
            <span className="h-1.5 rounded-full bg-[#444]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, detail, icon: Icon, tone }: {
  title: string;
  value: string;
  detail: string;
  icon: React.ElementType;
  tone: string;
}) {
  return (
    <Card className="overflow-hidden border-0 shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-2 text-2xl font-black">{value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
          </div>
          <div className={`rounded-2xl p-3 ${tone}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Dashboard({ onOpenBill }: { onOpenBill: () => void }) {
  const effectiveSavings = bill.monthlySavings;
  const annualProjection = bill.monthlySavings * 12;

  return (
    <div className="min-h-screen bg-[#f5f7f3]">
      <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <ResolveLogo />
          <div className="flex items-center gap-3">
            <Badge className="bg-[#4fb400] text-white hover:bg-[#4fb400]">
              <Sparkles className="mr-1 h-3 w-3" />
              Modelo baseado na fatura real
            </Badge>
            <Button onClick={onOpenBill} className="bg-zinc-800 text-white hover:bg-zinc-700 hover:text-white">
              <ReceiptText className="mr-2 h-4 w-4" />
              Ver conta modelo
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="border-0 bg-gradient-to-br from-white via-white to-lime-50 shadow-lg">
            <CardContent className="p-8">
              <Badge variant="outline" className="border-[#4fb400]/40 text-[#3f8f00]">Resolve Energia</Badge>
              <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-zinc-800">
                Conta digital com comparação clara entre o cenário tradicional e o cenário com energia compensada.
              </h1>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                O novo projeto transforma a fatura de maio/2026 em uma experiência web responsiva,
                com dados do consumidor, resumo financeiro, economia mensal, acumulado de 12 meses,
                vencimento e área de pagamento via Pix.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-muted-foreground">Referência</p>
                  <p className="text-2xl font-black">{bill.reference}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-muted-foreground">Instalação</p>
                  <p className="break-all text-xl font-black sm:text-2xl">{bill.installation}</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-sm text-muted-foreground">Vencimento</p>
                  <p className="text-2xl font-black">{bill.dueDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-zinc-900 text-white shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-300">Valor da Resolve</p>
                  <p className="mt-2 text-5xl font-black text-[#ffc400]">{formatCurrency(bill.amountDue)}</p>
                </div>
                <Wallet className="h-12 w-12 text-[#12a7c8]" />
              </div>
              <Separator className="my-6 bg-white/20" />
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-zinc-300">Quanto pagaria sem Resolve</span>
                  <strong>{formatCurrency(bill.withoutResolveTotal)}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-300">Total com Resolve + Equatorial</span>
                  <strong>{formatCurrency(bill.withResolveTotal)}</strong>
                </div>
                <div className="rounded-2xl bg-[#4fb400] p-4">
                  <div className="flex justify-between text-lg">
                    <span>Economia efetiva</span>
                    <strong>{formatCurrency(effectiveSavings)}</strong>
                  </div>
                  <p className="mt-1 text-sm text-white/80">Equivale ao desconto demonstrado na fatura.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard title="Economia do mês" value={formatCurrency(bill.monthlySavings)} detail="Maio/2026" icon={Lightbulb} tone="bg-cyan-100 text-cyan-700" />
          <MetricCard title="Total economizado" value={formatCurrency(bill.accumulatedSavings)} detail="Últimos 12 meses" icon={BarChart3} tone="bg-lime-100 text-lime-700" />
          <MetricCard title="Energia compensada" value={`${bill.compensatedEnergy} kWh`} detail={`${bill.discountPercent}% de desconto aplicado`} icon={Zap} tone="bg-yellow-100 text-yellow-700" />
          <MetricCard title="Projeção anual" value={formatCurrency(annualProjection)} detail="Mantendo a média atual" icon={Leaf} tone="bg-emerald-100 text-emerald-700" />
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <ScenarioCard
            title="Cenário sem Resolve Energia"
            subtitle="Modelo demonstrativo Equatorial"
            totalLabel="Quanto você pagaria"
            total={bill.withoutResolveTotal}
            rows={withoutResolveRows}
            accent="text-zinc-700"
          />
          <ScenarioCard
            title="Cenário com Resolve Energia"
            subtitle="Energia compensada com desconto"
            totalLabel="Total a pagar"
            total={bill.withResolveTotal}
            rows={withResolveRows}
            accent="text-[#4fb400]"
          />
        </section>
      </main>
    </div>
  );
}

function ScenarioCard({ title, subtitle, rows, totalLabel, total, accent }: {
  title: string;
  subtitle: string;
  rows: string[][];
  totalLabel: string;
  total: number;
  accent: string;
}) {
  return (
    <Card className="border-0 shadow-md">
      <CardHeader>
        <CardTitle className={accent}>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {rows.map(([description, quantity, rate, value]) => (
            <div key={description} className="grid grid-cols-[1fr_auto_auto_auto] gap-3 text-sm">
              <span>{description}</span>
              <span className="text-muted-foreground">{quantity}</span>
              <span className="text-muted-foreground">{rate}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <Separator className="my-4" />
        <div className="flex items-center justify-between text-lg font-black">
          <span>{totalLabel}</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function BillModel({ onBack }: { onBack: () => void }) {
  const copyBarcode = () => {
    navigator.clipboard.writeText(bill.barcode);
    alert('Código de barras copiado!');
  };

  return (
    <div className="min-h-screen bg-zinc-100 py-6 print:bg-white print:py-0">
      <div className="mx-auto mb-4 flex max-w-5xl justify-between px-4 print:hidden">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeftRight className="mr-2 h-4 w-4" />
          Voltar ao dashboard
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={copyBarcode}>
            <Copy className="mr-2 h-4 w-4" />
            Copiar linha digitável
          </Button>
          <Button onClick={() => window.print()} className="bg-zinc-900 hover:bg-zinc-800">
            <Download className="mr-2 h-4 w-4" />
            Exportar PDF
          </Button>
        </div>
      </div>

      <main className="mx-auto max-w-5xl bg-white p-5 shadow-2xl print:max-w-none print:shadow-none">
        <section className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
          <ResolveLogo />
          <div className="text-sm">
            <h2 className="font-black">{bill.company}</h2>
            <p>{bill.cnpj}</p>
            <p>{bill.companyAddress}</p>
            <p>CEP: 57036-001</p>
          </div>
        </section>

        <section className="mt-6 grid gap-2 md:grid-cols-[1.55fr_1fr]">
          <div className="rounded-md border-2 border-zinc-900 p-4">
            <h1 className="text-xl font-black">{bill.customer}</h1>
            <p>CPF/CNPJ: {bill.cpf}</p>
            <p>ENDEREÇO: {bill.address}</p>
            <p>{bill.district}</p>
            <p>CEP: {bill.zipCode}</p>
            <p className="mt-5 text-lg font-black">DATA DE EMISSÃO: <span className="font-normal">{bill.issueDate}</span></p>
          </div>

          <div className="grid gap-2">
            <div className="grid grid-cols-2 rounded-md border-2 border-zinc-900 text-center">
              <div className="p-3">
                <p className="text-sm">Referente a</p>
                <p className="text-2xl font-black">{bill.reference}</p>
              </div>
              <div className="border-l-2 border-zinc-900 p-3">
                <p className="text-sm">Nº da instalação</p>
                <p className="text-2xl font-black">{bill.installation}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 rounded-md border-2 border-zinc-900 text-center">
              <div className="p-3">
                <p className="text-sm">Vencimento</p>
                <p className="text-2xl font-black">{bill.dueDate}</p>
              </div>
              <div className="border-l-2 border-zinc-900 p-3">
                <p className="text-sm">Valor a pagar</p>
                <p className="text-2xl font-black">{formatCurrency(bill.amountDue)}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 rounded-md border-2 border-zinc-900 text-center text-sm">
              <div className="p-3"><p>ANTERIOR</p><strong>{bill.previousReading}</strong></div>
              <div className="border-x-2 border-zinc-900 p-3"><p>ATUAL</p><strong>{bill.currentReading}</strong></div>
              <div className="p-3"><p>PRÓXIMA</p><strong>{bill.nextReading}</strong></div>
            </div>
          </div>
        </section>

        <section className="mt-3 rounded-md border-2 border-zinc-900 p-3 text-center">
          <h2 className="text-2xl">Esta é sua conta com a Resolve Energia</h2>
          <p className="text-sm">Atenção: É necessário pagar a fatura da Equatorial separadamente. Os valores descritos abaixo são apenas demonstrativos.</p>
        </section>

        <section className="mt-2 grid gap-0 rounded-md border-2 border-zinc-900 md:grid-cols-2">
          <div className="p-3 md:border-r-2 md:border-zinc-900">
            <BillScenarioTable title="Cenário sem Resolve Energia" rows={withoutResolveRows} totalLabel="Quanto você pagaria (R$)" total={bill.withoutResolveTotal} />
          </div>
          <div className="p-3">
            <BillScenarioTable title="Cenário com Resolve Energia" rows={withResolveRows} totalLabel="Total a pagar (R$)" total={bill.withResolveTotal} resolve />
          </div>
        </section>

        <section className="mt-2 grid gap-2 md:grid-cols-[1fr_0.95fr]">
          <div className="rounded-md border-2 border-zinc-900 p-3">
            <h3 className="text-lg font-black">Saldo de Energia: {bill.energyBalance}kWh</h3>
            <p className="text-sm">
              Caso o boleto seja pago após a data de vencimento será cobrado no mês seguinte
              2% de multa e 1% de juros ao mês pro rata ajustados pelo IGPM/FGV.
            </p>
          </div>
          <div className="flex items-center justify-center gap-5 rounded-md border-2 border-zinc-900 p-3">
            <ResolveLogo />
            <div>
              <h3 className="font-black text-[#ffc400]">Tem dúvidas?</h3>
              <p className="text-sm">Acesse nossas perguntas frequentes e entenda sua fatura</p>
            </div>
          </div>
        </section>

        <section className="mt-3 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-[#13afd0] p-5 text-center text-white">
            <p className="font-bold">Esse mês você economizou:</p>
            <p className="text-3xl font-black">{formatCurrency(bill.monthlySavings)}</p>
          </div>
          <div className="rounded-xl bg-[#55be00] p-5 text-center text-white">
            <p className="font-bold">Total já economizado <span className="text-xs font-normal">(nos últimos 12 meses)</span></p>
            <p className="text-3xl font-black">{formatCurrency(bill.accumulatedSavings)}</p>
          </div>
        </section>

        <section className="mt-4 text-center">
          <div className="mx-auto w-fit bg-zinc-50 px-8 py-1 font-mono text-lg">{bill.barcode}</div>
          <div className="mt-3 grid items-end gap-6 md:grid-cols-[1fr_150px]">
            <div className="h-28 rounded-sm border bg-[repeating-linear-gradient(90deg,#111_0,#111_2px,#fff_2px,#fff_5px,#111_5px,#111_8px,#fff_8px,#fff_12px)]" />
            <div className="text-center">
              <div className="mx-auto grid h-28 w-28 place-items-center border-4 border-zinc-900 bg-white">
                <QrCode className="h-20 w-20" />
              </div>
              <p className="mt-2 text-sm">Pague com Pix</p>
            </div>
          </div>
          <p className="mt-3 text-sm">
            Valor a pagar: {formatCurrency(bill.amountDue)} | Nº Documento: {bill.documentNumber} | Vencimento: {bill.dueDate}
          </p>
        </section>
      </main>
    </div>
  );
}

function BillScenarioTable({ title, rows, totalLabel, total, resolve = false }: {
  title: string;
  rows: string[][];
  totalLabel: string;
  total: number;
  resolve?: boolean;
}) {
  return (
    <div>
      <h3 className="text-lg font-black text-[#d4aa00]">{title}</h3>
      <div className="mt-4 grid grid-cols-[1fr_auto_auto_auto] gap-x-3 text-sm">
        <strong className="text-[#4fb400]">Descrição</strong>
        <strong className="text-[#4fb400]">Quantidade</strong>
        <strong className="text-[#4fb400]">Tarifa (R$)</strong>
        <strong className="text-[#4fb400]">Valor (R$)</strong>
        {rows.map(([description, quantity, rate, value]) => (
          <React.Fragment key={description}>
            <span className="py-1">{description}</span>
            <span className="py-1 text-right">{quantity === '-' ? '' : quantity}</span>
            <span className="py-1 text-right">{rate === '-' ? '' : rate}</span>
            <span className="py-1 text-right">{value}</span>
          </React.Fragment>
        ))}
      </div>
      {resolve && (
        <div className="mt-2 space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-[#4fb400] font-bold">Desconto</span>
            <Badge className="bg-[#ffc400] text-white hover:bg-[#ffc400]">{bill.discountPercent}%</Badge>
          </div>
          <div className="flex justify-between"><span>Total Resolve (R$)</span><span>{formatCurrency(bill.resolveTotal)}</span></div>
          <div className="flex justify-between"><span>Total Equatorial</span><span>{formatCurrency(bill.equatorialTotal)}</span></div>
        </div>
      )}
      <div className="mt-5 flex justify-between text-base font-black">
        <span>{totalLabel}</span>
        <span>{formatCurrency(total)}</span>
      </div>
      {resolve && (
        <div className="mt-2 flex justify-between font-black text-[#4fb400]">
          <span>Desconto</span>
          <span>{formatCurrency(bill.monthlySavings)}</span>
        </div>
      )}
    </div>
  );
}

export default function ContaResolve() {
  const [view, setView] = React.useState<'dashboard' | 'bill'>('dashboard');

  if (view === 'bill') {
    return <BillModel onBack={() => setView('dashboard')} />;
  }

  return <Dashboard onOpenBill={() => setView('bill')} />;
}
