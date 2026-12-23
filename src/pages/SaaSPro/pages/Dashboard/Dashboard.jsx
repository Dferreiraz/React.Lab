import { useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { performanceData, revenueByService } from '../../data/mockData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement)

export default function Dashboard() {
  const [stats] = useState({
    appointments: 24,
    servicesCompleted: 156,
    monthlyRevenue: 12450,
    clientsServed: 89,
  })

  const lineChartData = {
    labels: performanceData.labels,
    datasets: [
      {
        label: 'Desempenho',
        data: performanceData.data,
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
    },
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 max-[768px]:grid-cols-1">
        <div className="bg-white rounded-xl p-6 shadow-[0_2px_4px_rgba(171,190,209,0.2)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(171,190,209,0.4)]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[0.9375rem] font-medium text-[#717171]">Agendamentos</h3>
            <i className="bx bx-calendar text-2xl text-[#4CAF50]"></i>
          </div>
          <div className="text-[2rem] font-bold text-[#263238] mb-3">{stats.appointments}</div>
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-2xl text-[0.8125rem] font-semibold badge-success">
            <i className="bx bx-up-arrow-alt text-base"></i>
            +12%
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-[0_2px_4px_rgba(171,190,209,0.2)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(171,190,209,0.4)]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[0.9375rem] font-medium text-[#717171]">Serviços Realizados</h3>
            <i className="bx bx-check-circle text-2xl text-[#4CAF50]"></i>
          </div>
          <div className="text-[2rem] font-bold text-[#263238] mb-3">{stats.servicesCompleted}</div>
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-2xl text-[0.8125rem] font-semibold badge-success">
            <i className="bx bx-up-arrow-alt text-base"></i>
            +8%
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-[0_2px_4px_rgba(171,190,209,0.2)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(171,190,209,0.4)]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[0.9375rem] font-medium text-[#717171]">Ganhos do Mês</h3>
            <i className="bx bx-dollar text-2xl text-[#4CAF50]"></i>
          </div>
          <div className="text-[2rem] font-bold text-[#263238] mb-3">
            R$ {stats.monthlyRevenue.toLocaleString('pt-BR')}
          </div>
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-2xl text-[0.8125rem] font-semibold badge-success">
            <i className="bx bx-up-arrow-alt text-base"></i>
            +15%
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-[0_2px_4px_rgba(171,190,209,0.2)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(171,190,209,0.4)]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[0.9375rem] font-medium text-[#717171]">Clientes Atendidos</h3>
            <i className="bx bx-user text-2xl text-[#4CAF50]"></i>
          </div>
          <div className="text-[2rem] font-bold text-[#263238] mb-3">{stats.clientsServed}</div>
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-2xl text-[0.8125rem] font-semibold badge-warning">
            <i className="bx bx-down-arrow-alt text-base"></i>
            -3%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[2fr_1fr] gap-5 max-[1024px]:grid-cols-1">
        <div className="bg-white rounded-xl p-6 shadow-[0_2px_4px_rgba(171,190,209,0.2)]">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-[#263238]">Desempenho Mensal</h2>
          </div>
          <div className="h-[300px]">
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-[0_2px_4px_rgba(171,190,209,0.2)]">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-[#263238]">Receita por Serviço</h2>
          </div>
          <div className="flex flex-col gap-4">
            {revenueByService.map((item) => (
              <div key={item.service} className="flex items-center gap-3">
                <div className="w-[120px] text-sm text-[#717171]">{item.service}</div>
                <div className="flex-1 h-2 bg-[#F3F4F6] rounded overflow-hidden">
                  <div
                    className="h-full bg-[#4CAF50] rounded transition-[width] duration-500"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <div className="w-10 text-right text-sm font-semibold text-[#263238]">
                  {item.percentage}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
