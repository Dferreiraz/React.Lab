import TimSmith from '../../assets/images/tim-smith.svg';

import logoCliente1 from '../../assets/images/Logo-Cliente.svg';
import logoCliente2 from '../../assets/images/Logo-Cliente2.svg';
import logoCliente3 from '../../assets/images/Logo-Cliente3.svg';
import logoCliente4 from '../../assets/images/Logo-Cliente4.svg';
import logoCliente5 from '../../assets/images/Logo-Cliente5.svg';
import logoCliente6 from '../../assets/images/Logo-Cliente6.svg';

const clientLogos = [
  logoCliente1,
  logoCliente2,
  logoCliente3,
  logoCliente4,
  logoCliente5,
  logoCliente6
];

export const Testimonial = () => {
  return (
    <section className="py-20 bg-[#F5F7FA]">
      <div className="max-w-[1200px] mx-auto px-5 flex items-center gap-[60px] max-[968px]:flex-col">
        <div className="flex-[0_0_400px] max-[968px]:flex-auto max-[968px]:w-full max-[968px]:max-w-[400px]">
          <img
            src={TimSmith}
            alt="Tim Smith - British Dragon Boat Racing Association"
            className="w-full h-[400px] object-cover rounded-xl shadow-[0_8px_16px_rgba(171,190,209,0.4)]"
          />
        </div>
        <div className="flex-1">
          <p className="text-base leading-[1.8] mb-8 text-[#717171]">
            Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, qui stristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.
          </p>
          <div>
            <h4 className="text-xl text-[#4CAF50] mb-1 font-semibold leading-[1.2]">Tim Smith</h4>
            <p className="text-sm text-[#89939E] mb-10">British Dragon Boat Racing Association</p>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-5 max-[968px]:flex-col max-[968px]:items-start">
            <div className="flex gap-6 items-center">
              {clientLogos.map((logo, index) => (
                <img
                  key={index}
                  src={logo}
                  alt={`Client ${index + 1}`}
                  className="max-h-8 object-contain opacity-60 transition-opacity duration-300 hover:opacity-100"
                />
              ))}
            </div>
            <a href="#all-customers" className="text-[#4CAF50] font-semibold text-base flex items-center gap-2 transition-all duration-300 hover:gap-3">
              Meet all customers <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
