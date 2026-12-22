import membersIcon from '../../assets/images/members.svg';
import clubsIcon from '../../assets/images/clubs.svg';
import eventbookingsIcon from '../../assets/images/eventbookings.svg';
import paymentsIcon from '../../assets/images/payments.svg';

const statsData = [
  { icon: membersIcon, value: '2,245,341', label: 'Members' },
  { icon: clubsIcon, value: '46,328', label: 'Clubs' },
  { icon: eventbookingsIcon, value: '828,867', label: 'Event Bookings' },
  { icon: paymentsIcon, value: '1,926,436', label: 'Payments' }
];

export const Stats = () => {
  return (
    <section className="py-20 bg-[#F5F7FA]">
      <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between gap-10 max-[768px]:flex-col max-[768px]:text-center">
        <div className="flex-1">
          <h2 className="text-[36px] mb-[10px] text-[#4D4D4D] font-semibold leading-[1.2]">Helping a local <br /> <span className="text-[#4CAF50]">business reinvent itself</span></h2>
          <p>We reached here with our hard work and dedication</p>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-10 max-[768px]:grid-cols-1">
          {statsData.map((stat, index) => (
            <div key={index} className="flex items-center gap-[15px]">
              <img src={stat.icon} alt={stat.label} />
              <div>
                <h4 className="text-[28px] text-[#4D4D4D] font-semibold leading-[1.2]">{stat.value}</h4>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
