import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Cpu, ChevronLeft, ChevronRight } from 'lucide-react';

export default function BentoServices() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
  
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  return (
    <section id="services" style={{
      backgroundColor: 'var(--bg-primary)',
      padding: '120px 40px',
      position: 'relative',
      zIndex: 2,
    }}>
      <div className="bento-grid" style={{
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        
        {/* Intro / Live Clock Card */}
        <div className="glass-panel bento-intro" style={{
          padding: '40px',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%'
        }}>
          <div>
            <h3 style={{ fontSize: '32px', marginBottom: '16px', color: 'var(--accent-primary)' }}>
              Data & ML Engineer experienced in building intelligent systems.
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
              If you're looking to start a new data-driven project, get in touch to discuss your requirements with me in more detail.
            </p>
            <button style={{
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '99px',
              fontWeight: 700,
              cursor: 'pointer'
            }}>
              Say hello
            </button>
          </div>
          <div style={{ marginTop: '40px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{formatDate(time)}</p>
            <p style={{ fontSize: '32px', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{formatTime(time)}</p>
          </div>
        </div>



        {/* Machine Learning Card */}
        <div className="glass-panel bento-ml" style={{
          padding: '32px',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Code2 size={24} color="var(--accent-primary)" />
              <h4 style={{ fontSize: '20px' }}>Machine Learning</h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.5 }}>
              Designing and deploying robust machine learning models to solve complex real-world challenges.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '24px', flexWrap: 'wrap' }}>
            {['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn'].map(tech => (
              <span key={tech} style={{ 
                padding: '6px 12px', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                border: '1px solid var(--border-light)', 
                borderRadius: '8px', 
                fontSize: '12px' 
              }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Data Analytics Card */}
        <div className="glass-panel bento-da" style={{
          padding: '32px',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
          position: 'relative',
          height: '100%'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Database size={24} color="var(--accent-blue)" />
              <h4 style={{ fontSize: '20px' }}>Data Analytics</h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.5 }}>
              Translating raw, unstructured data into clear, actionable insights that drive business decisions.
            </p>
          </div>
          
          <div style={{ 
            marginTop: '24px', 
            background: '#111', 
            padding: '16px', 
            borderRadius: '12px',
            border: '1px solid var(--border-light)',
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#a1a1aa',
            position: 'relative',
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center'
          }}>
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <span style={{ color: '#c678dd' }}>SELECT</span> insights<br/>
                <span style={{ color: '#c678dd' }}>FROM</span> raw_data<br/>
                <span style={{ color: '#c678dd' }}>WHERE</span> impact &gt; <span style={{ color: '#d19a66' }}>0.99</span>;
              </motion.div>
              <motion.div
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '14px',
                  background: 'var(--accent-blue)',
                  marginLeft: '4px',
                  verticalAlign: 'middle'
                }}
              />
            </div>
          </div>
        </div>

        {/* IoT Card */}
        <div className="glass-panel bento-iot" style={{
          padding: '32px',
          borderRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Cpu size={24} color="var(--accent-success)" />
              <h4 style={{ fontSize: '20px' }}>Internet of Things</h4>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.5, maxWidth: '500px' }}>
              Bridging the gap between edge hardware and cloud analytics to build intelligent sensor networks.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '8px', marginTop: '24px', flexWrap: 'wrap' }}>
            {['ESP32', 'Arduino', 'Sensors', 'FPGA', 'Raspberry Pi'].map(tech => (
              <span key={tech} style={{ 
                padding: '6px 12px', 
                backgroundColor: 'rgba(255,255,255,0.05)', 
                border: '1px solid var(--border-light)', 
                borderRadius: '8px', 
                fontSize: '12px' 
              }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
