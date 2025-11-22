import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, Terminal, Package, ArrowRight, Layers } from 'lucide-react';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f8fafc',
      color: '#1e293b',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '600px',
        width: '100%',
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}>
        <div style={{
          backgroundColor: '#4f46e5',
          padding: '40px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{
            display: 'inline-flex',
            padding: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            marginBottom: '20px'
          }}>
            <Layers size={48} color="white" />
          </div>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '700' }}>Component System</h1>
          <p style={{ margin: '10px 0 0', opacity: 0.9 }}>React UI Kit</p>
        </div>

        <div style={{ padding: '40px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px',
            marginBottom: '32px'
          }}>
            <div style={{
              backgroundColor: '#eef2ff',
              padding: '10px',
              borderRadius: '8px',
              color: '#4f46e5'
            }}>
              <BookOpen size={24} />
            </div>
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: '600' }}>Documentation & Demo</h3>
              <p style={{ margin: 0, lineHeight: '1.5', color: '#64748b' }}>
                This application acts as a library. All components (Input, Toast, Sidebar) are developed, tested, and documented within <strong>Storybook</strong>.
              </p>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px',
            marginBottom: '32px'
          }}>
            <div style={{
              backgroundColor: '#eef2ff',
              padding: '10px',
              borderRadius: '8px',
              color: '#4f46e5'
            }}>
              <Package size={24} />
            </div>
            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: '600' }}>Included Components</h3>
              <ul style={{ 
                margin: 0, 
                paddingLeft: '20px', 
                color: '#64748b',
                lineHeight: '1.6'
              }}>
                <li><strong>Input:</strong> With validation, icons, and password toggle.</li>
                <li><strong>Toast:</strong> Notification system with auto-dismiss.</li>
                <li><strong>Sidebar:</strong> Recursive navigation menu.</li>
              </ul>
            </div>
          </div>

          <div style={{ marginTop: '40px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '12px', 
              fontWeight: '600', 
              color: '#94a3b8', 
              marginBottom: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Run Storybook
            </label>
            <div style={{
              backgroundColor: '#1e293b',
              borderRadius: '8px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: '1px solid #334155'
            }}>
              <code style={{ 
                fontFamily: 'source-code-pro, Menlo, Monaco, Consolas, "Courier New", monospace',
                color: '#38bdf8',
                fontSize: '16px'
              }}>
                <span style={{ color: '#a5b4fc' }}>$</span> npm run storybook
              </code>
              <Terminal size={20} color="#94a3b8" />
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#f1f5f9',
          padding: '20px 40px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '14px',
          color: '#64748b'
        }}>
          <span>v1.0.0</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Ready for development <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </div>
  </StrictMode>,
);