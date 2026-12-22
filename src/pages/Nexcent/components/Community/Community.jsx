import icon1 from '../../assets/images/Icon.svg';
import icon2 from '../../assets/images/Icon(1).svg';
import icon3 from '../../assets/images/Icon(2).svg';

const communityData = [
  {
    icon: icon1,
    title: 'Membership Organisations',
    desc: 'Our membership management software provides full automation of membership renewals and payments'
  },
  {
    icon: icon2,
    title: 'National Associations',
    desc: 'Our membership management software provides full automation of membership renewals and payments'
  },
  {
    icon: icon3,
    title: 'Clubs And Groups',
    desc: 'Our membership management software provides full automation of membership renewals and payments'
  }
];

export const Community = () => {
  return (
    <section className="py-20">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="max-w-[600px] mx-auto mb-10 text-center">
          <h2 className="text-[36px] mb-[10px] text-[#4D4D4D] font-semibold leading-[1.2]">Manage your entire community <br /> in a single system</h2>
          <p>Who is Nextcent suitable for?</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[30px] text-center max-[768px]:grid-cols-1">
          {communityData.map((item, index) => (
            <div key={index} className="bg-white p-[30px] rounded-lg shadow-[0_2px_4px_rgba(171,190,209,0.2)] transition-[transform,box-shadow] duration-300 hover:-translate-y-[5px] hover:shadow-[0_8px_16px_rgba(171,190,209,0.4)]">
              <div className="mb-5 flex justify-center">
                <img src={item.icon} alt={`Ícone de ${item.title}`} />
              </div>
              <h3 className="text-[28px] mb-[10px] text-[#263238] font-semibold leading-[1.2]">{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
