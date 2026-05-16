import React, { useState } from 'react';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CBadge,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from '@coreui/react';

const COLORS = {
  l3: { bg: '#1a3c5e', border: '#2d6a9f', text: '#ffffff' },
  cctv: { bg: '#1a5e3c', border: '#2d9f6a', text: '#ffffff', light: '#e8f5ee' },
  ac: { bg: '#5e3c1a', border: '#9f6a2d', text: '#ffffff', light: '#f5ece8' },
  ap: { bg: '#3c1a5e', border: '#6a2d9f', text: '#ffffff', light: '#ece8f5' },
  vlan: { bg: '#f0f4f8', border: '#cbd5e0', text: '#2d3748' },
};

const NETWORK_DATA = {
  l3Switch: {
    name: 'L3 Core Switch',
    model: 'Cisco Catalyst 3850 / Huawei S5731',
    ip: '192.168.0.1',
    subnet: '192.168.0.0/16',
    description: 'L3 Switch ตัวหลัก — ทำหน้าที่ Inter-VLAN Routing และ QoS',
  },
  systems: [
    {
      id: 'cctv',
      name: 'CCTV System',
      color: COLORS.cctv,
      vlan: 'VLAN 10',
      subnet: '192.168.10.0/24',
      gateway: '192.168.10.1',
      bandwidth: '100 Mbps (Guaranteed)',
      description: 'ระบบกล้องวงจรปิด NVR/DVR',
      devices: [
        { name: 'NVR Server', ip: '192.168.10.10', role: 'Storage / Recording' },
        { name: 'IP Camera #1', ip: '192.168.10.11', role: '4MP Dome Camera' },
        { name: 'IP Camera #2', ip: '192.168.10.12', role: '4MP Bullet Camera' },
        { name: 'CCTV L2 Switch', ip: '192.168.10.2', role: 'Access Layer Switch' },
      ],
      l2Switch: 'CCTV L2 Switch (192.168.10.2)',
    },
    {
      id: 'ac',
      name: 'Access Control',
      color: COLORS.ac,
      vlan: 'VLAN 20',
      subnet: '192.168.20.0/24',
      gateway: '192.168.20.1',
      bandwidth: '100 Mbps (Guaranteed)',
      description: 'ระบบควบคุมการเข้า-ออก',
      devices: [
        { name: 'AC Controller', ip: '192.168.20.10', role: 'Central Controller' },
        { name: 'Door Reader #1', ip: '192.168.20.11', role: 'RFID / Card Reader' },
        { name: 'Door Reader #2', ip: '192.168.20.12', role: 'RFID / Card Reader' },
        { name: 'AC L2 Switch', ip: '192.168.20.2', role: 'Access Layer Switch' },
      ],
      l2Switch: 'AC L2 Switch (192.168.20.2)',
    },
    {
      id: 'ap',
      name: 'Wireless AP',
      color: COLORS.ap,
      vlan: 'VLAN 30',
      subnet: '192.168.30.0/24',
      gateway: '192.168.30.1',
      bandwidth: '100 Mbps (Guaranteed)',
      description: 'ระบบ Wi-Fi Access Point',
      devices: [
        { name: 'WLC Controller', ip: '192.168.30.10', role: 'Wireless LAN Controller' },
        { name: 'AP Unit #1', ip: '192.168.30.11', role: 'Wi-Fi 6 Access Point' },
        { name: 'AP Unit #2', ip: '192.168.30.12', role: 'Wi-Fi 6 Access Point' },
        { name: 'AP L2 Switch', ip: '192.168.30.2', role: 'Access Layer Switch' },
      ],
      l2Switch: 'AP L2 Switch (192.168.30.2)',
    },
  ],
};

function DeviceBox({ label, ip, small }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #cbd5e0',
      borderRadius: 6,
      padding: small ? '4px 8px' : '6px 12px',
      fontSize: small ? 11 : 12,
      textAlign: 'center',
      marginTop: 4,
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    }}>
      <div style={{ fontWeight: 600, color: '#2d3748' }}>{label}</div>
      {ip && <div style={{ color: '#718096', fontSize: 10 }}>{ip}</div>}
    </div>
  );
}

function Connector({ vertical }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      height: vertical ? 24 : undefined,
      alignItems: 'center',
    }}>
      <div style={{
        width: vertical ? 2 : '100%',
        height: vertical ? '100%' : 2,
        background: '#a0aec0',
        borderRadius: 1,
      }} />
    </div>
  );
}

function SystemCard({ system }) {
  const { color } = system;
  return (
    <div style={{
      flex: 1,
      border: `2px solid ${color.border}`,
      borderRadius: 10,
      overflow: 'hidden',
      background: '#fff',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      minWidth: 200,
    }}>
      {/* Header */}
      <div style={{
        background: color.bg,
        color: color.text,
        padding: '10px 14px',
        textAlign: 'center',
      }}>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{system.name}</div>
        <div style={{ fontSize: 11, opacity: 0.85 }}>{system.vlan} | {system.subnet}</div>
      </div>

      {/* Gateway badge */}
      <div style={{ background: color.light || '#f7fafc', padding: '6px 12px', borderBottom: `1px solid ${color.border}` }}>
        <div style={{ fontSize: 11, color: '#4a5568' }}>
          Gateway (SVI): <strong>{system.gateway}</strong>
        </div>
        <div style={{ fontSize: 11, color: '#4a5568' }}>
          Bandwidth: <strong>{system.bandwidth}</strong>
        </div>
      </div>

      {/* L2 Switch */}
      <div style={{ padding: '8px 12px' }}>
        <DeviceBox label="L2 Switch" ip={system.devices.find(d => d.name.includes('L2'))?.ip} />
        <Connector vertical />
        {/* End devices */}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
          {system.devices.filter(d => !d.name.includes('L2')).map(dev => (
            <div key={dev.name} style={{ flex: '1 1 80px' }}>
              <DeviceBox label={dev.name} ip={dev.ip} small />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TopologyDiagram() {
  return (
    <div style={{ padding: 24, background: '#f7fafc', borderRadius: 10, border: '1px solid #e2e8f0' }}>
      {/* L3 Switch */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 0 }}>
        <div style={{
          background: COLORS.l3.bg,
          color: COLORS.l3.text,
          border: `2px solid ${COLORS.l3.border}`,
          borderRadius: 10,
          padding: '12px 32px',
          textAlign: 'center',
          minWidth: 280,
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>L3 Core Switch</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>
            {NETWORK_DATA.l3Switch.model}
          </div>
          <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>
            Inter-VLAN Routing | QoS | Trunk Port
          </div>
        </div>
      </div>

      {/* Trunk lines down */}
      <div style={{ display: 'flex', justifyContent: 'space-around', height: 32, position: 'relative', margin: '0 60px' }}>
        {NETWORK_DATA.systems.map((s) => (
          <div key={s.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <div style={{ width: 2, flex: 1, background: s.color.border }} />
            <div style={{
              fontSize: 10,
              background: s.color.bg,
              color: s.color.text,
              borderRadius: 4,
              padding: '2px 6px',
              whiteSpace: 'nowrap',
            }}>
              {s.vlan}
            </div>
            <div style={{ width: 2, height: 8, background: s.color.border }} />
          </div>
        ))}
      </div>

      {/* 3 System Cards */}
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {NETWORK_DATA.systems.map(system => (
          <SystemCard key={system.id} system={system} />
        ))}
      </div>

      {/* Broadcast domain annotation */}
      <div style={{
        marginTop: 16,
        padding: '8px 16px',
        background: '#ebf8ff',
        border: '1px dashed #63b3ed',
        borderRadius: 8,
        fontSize: 12,
        color: '#2c5282',
        textAlign: 'center',
      }}>
        <strong>Broadcast Domain:</strong> ทั้ง 3 ระบบสามารถสื่อสารกันได้ผ่าน Inter-VLAN Routing บน L3 Switch
        &nbsp;|&nbsp; <strong>QoS:</strong> แต่ละระบบได้รับ Bandwidth เท่ากัน (Equal Weighted Fair Queuing)
      </div>
    </div>
  );
}

function IPTable() {
  return (
    <CTable small bordered responsive>
      <CTableHead color="dark">
        <CTableRow>
          <CTableHeaderCell>ระบบ</CTableHeaderCell>
          <CTableHeaderCell>VLAN</CTableHeaderCell>
          <CTableHeaderCell>Subnet</CTableHeaderCell>
          <CTableHeaderCell>Gateway (SVI)</CTableHeaderCell>
          <CTableHeaderCell>Broadcast</CTableHeaderCell>
          <CTableHeaderCell>DHCP Range</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        {NETWORK_DATA.systems.map(s => (
          <CTableRow key={s.id}>
            <CTableDataCell>
              <CBadge style={{ background: s.color.bg, color: s.color.text }}>{s.name}</CBadge>
            </CTableDataCell>
            <CTableDataCell>{s.vlan}</CTableDataCell>
            <CTableDataCell>{s.subnet}</CTableDataCell>
            <CTableDataCell><strong>{s.gateway}</strong></CTableDataCell>
            <CTableDataCell>{s.subnet.replace('/24', '.255')}</CTableDataCell>
            <CTableDataCell>
              {s.gateway.replace('.1', '.50')} – {s.gateway.replace('.1', '.200')}
            </CTableDataCell>
          </CTableRow>
        ))}
      </CTableBody>
    </CTable>
  );
}

function DeviceTable() {
  return (
    <CTable small bordered responsive>
      <CTableHead color="dark">
        <CTableRow>
          <CTableHeaderCell>ระบบ</CTableHeaderCell>
          <CTableHeaderCell>Device</CTableHeaderCell>
          <CTableHeaderCell>IP Address</CTableHeaderCell>
          <CTableHeaderCell>Role</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        <CTableRow>
          <CTableDataCell rowSpan={2}>
            <CBadge style={{ background: COLORS.l3.bg, color: COLORS.l3.text }}>Core</CBadge>
          </CTableDataCell>
          <CTableDataCell>L3 Core Switch</CTableDataCell>
          <CTableDataCell>192.168.0.1</CTableDataCell>
          <CTableDataCell>Inter-VLAN Router / Core Switch</CTableDataCell>
        </CTableRow>
        {NETWORK_DATA.systems.flatMap(s =>
          s.devices.map((d, i) => (
            <CTableRow key={`${s.id}-${i}`}>
              {i === 0 && (
                <CTableDataCell rowSpan={s.devices.length}>
                  <CBadge style={{ background: s.color.bg, color: s.color.text }}>{s.name}</CBadge>
                </CTableDataCell>
              )}
              <CTableDataCell>{d.name}</CTableDataCell>
              <CTableDataCell>{d.ip}</CTableDataCell>
              <CTableDataCell>{d.role}</CTableDataCell>
            </CTableRow>
          ))
        )}
      </CTableBody>
    </CTable>
  );
}

const NetworkTopology = () => {
  const [tab, setTab] = useState('diagram');

  const tabs = [
    { id: 'diagram', label: 'Network Diagram' },
    { id: 'ip', label: 'IP Address Plan' },
    { id: 'devices', label: 'Device List' },
    { id: 'config', label: 'Config Guide' },
  ];

  return (
    <CCard style={{ width: '100%', minWidth: 900 }}>
      <CCardHeader>
        <strong>L3 Network Architecture</strong>
        <span style={{ fontSize: 13, color: '#718096', marginLeft: 12 }}>
          CCTV | Access Control | Wireless AP — Equal Bandwidth, Separate Gateway
        </span>
      </CCardHeader>
      <CCardBody>
        {/* Tab nav */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid #e2e8f0' }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '8px 18px',
                border: 'none',
                borderBottom: tab === t.id ? '2px solid #3182ce' : '2px solid transparent',
                background: 'none',
                color: tab === t.id ? '#3182ce' : '#718096',
                fontWeight: tab === t.id ? 700 : 400,
                cursor: 'pointer',
                fontSize: 14,
                marginBottom: -2,
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'diagram' && <TopologyDiagram />}

        {tab === 'ip' && (
          <>
            <p style={{ color: '#4a5568', marginBottom: 12, fontSize: 14 }}>
              แผน IP Address แยกตามระบบ — แต่ละ VLAN มี Gateway (SVI) บน L3 Switch และมี Broadcast Domain ของตัวเอง
              โดย L3 Switch ทำ Inter-VLAN Routing ให้ 3 ระบบสามารถสื่อสารกันได้
            </p>
            <IPTable />
          </>
        )}

        {tab === 'devices' && (
          <>
            <p style={{ color: '#4a5568', marginBottom: 12, fontSize: 14 }}>
              รายการ Device ทั้งหมดในระบบพร้อม IP Address และ Role
            </p>
            <DeviceTable />
          </>
        )}

        {tab === 'config' && (
          <div style={{ fontFamily: 'monospace', fontSize: 13 }}>
            <p style={{ fontFamily: 'sans-serif', color: '#4a5568', marginBottom: 16 }}>
              ตัวอย่าง Configuration สำหรับ L3 Switch (Cisco IOS) — สร้าง VLAN, SVI Gateway, และตั้งค่า QoS
            </p>

            <div style={{ background: '#1a202c', color: '#a0aec0', borderRadius: 8, padding: 16, marginBottom: 16, overflow: 'auto' }}>
              <div style={{ color: '#68d391', marginBottom: 8 }}># --- สร้าง VLAN ---</div>
              <div>vlan 10</div>
              <div style={{ paddingLeft: 16 }}>name CCTV</div>
              <div>vlan 20</div>
              <div style={{ paddingLeft: 16 }}>name ACCESS_CONTROL</div>
              <div>vlan 30</div>
              <div style={{ paddingLeft: 16 }}>name WIRELESS_AP</div>
              <br />
              <div style={{ color: '#68d391' }}># --- SVI Gateway แต่ละระบบ (Gateway แยกกัน) ---</div>
              <div>interface Vlan10</div>
              <div style={{ paddingLeft: 16 }}>description CCTV_Gateway</div>
              <div style={{ paddingLeft: 16 }}>ip address 192.168.10.1 255.255.255.0</div>
              <div style={{ paddingLeft: 16 }}>no shutdown</div>
              <div>interface Vlan20</div>
              <div style={{ paddingLeft: 16 }}>description AC_Gateway</div>
              <div style={{ paddingLeft: 16 }}>ip address 192.168.20.1 255.255.255.0</div>
              <div style={{ paddingLeft: 16 }}>no shutdown</div>
              <div>interface Vlan30</div>
              <div style={{ paddingLeft: 16 }}>description AP_Gateway</div>
              <div style={{ paddingLeft: 16 }}>ip address 192.168.30.1 255.255.255.0</div>
              <div style={{ paddingLeft: 16 }}>no shutdown</div>
              <br />
              <div style={{ color: '#68d391' }}># --- QoS Equal Bandwidth (EWFQ) ---</div>
              <div>class-map match-any CCTV</div>
              <div style={{ paddingLeft: 16 }}>match vlan 10</div>
              <div>class-map match-any ACCESS_CTRL</div>
              <div style={{ paddingLeft: 16 }}>match vlan 20</div>
              <div>class-map match-any WIRELESS</div>
              <div style={{ paddingLeft: 16 }}>match vlan 30</div>
              <div>policy-map EQUAL_BW</div>
              <div style={{ paddingLeft: 16 }}>class CCTV</div>
              <div style={{ paddingLeft: 32 }}>bandwidth percent 33</div>
              <div style={{ paddingLeft: 16 }}>class ACCESS_CTRL</div>
              <div style={{ paddingLeft: 32 }}>bandwidth percent 33</div>
              <div style={{ paddingLeft: 16 }}>class WIRELESS</div>
              <div style={{ paddingLeft: 32 }}>bandwidth percent 34</div>
              <br />
              <div style={{ color: '#68d391' }}># --- Trunk Port ไปยัง L2 Switch แต่ละระบบ ---</div>
              <div>interface GigabitEthernet1/0/1  <span style={{ color: '#718096' }}> ! → CCTV L2 Switch</span></div>
              <div style={{ paddingLeft: 16 }}>switchport mode trunk</div>
              <div style={{ paddingLeft: 16 }}>switchport trunk allowed vlan 10</div>
              <div style={{ paddingLeft: 16 }}>service-policy output EQUAL_BW</div>
              <div>interface GigabitEthernet1/0/2  <span style={{ color: '#718096' }}> ! → AC L2 Switch</span></div>
              <div style={{ paddingLeft: 16 }}>switchport mode trunk</div>
              <div style={{ paddingLeft: 16 }}>switchport trunk allowed vlan 20</div>
              <div style={{ paddingLeft: 16 }}>service-policy output EQUAL_BW</div>
              <div>interface GigabitEthernet1/0/3  <span style={{ color: '#718096' }}> ! → AP L2 Switch</span></div>
              <div style={{ paddingLeft: 16 }}>switchport mode trunk</div>
              <div style={{ paddingLeft: 16 }}>switchport trunk allowed vlan 30</div>
              <div style={{ paddingLeft: 16 }}>service-policy output EQUAL_BW</div>
              <br />
              <div style={{ color: '#68d391' }}># --- IP Routing (Inter-VLAN) ---</div>
              <div>ip routing</div>
            </div>

            <div style={{
              background: '#fffbeb',
              border: '1px solid #f6e05e',
              borderRadius: 8,
              padding: 12,
              fontSize: 13,
              fontFamily: 'sans-serif',
              color: '#744210',
            }}>
              <strong>หมายเหตุ:</strong> แต่ละ VLAN มี Broadcast Domain แยกกัน แต่ L3 Switch ทำ Inter-VLAN Routing
              ให้อุปกรณ์ข้ามระบบสื่อสารกันได้ Gateway ของแต่ละระบบคือ SVI บน L3 Switch
              และ QoS ตั้ง bandwidth เท่ากัน (~33%) ต่อระบบ
            </div>
          </div>
        )}
      </CCardBody>
    </CCard>
  );
};

export default NetworkTopology;
