import React, { useState } from 'react'
import { injectGlobalStyles } from '../../styles/global'
import { layout } from './AppStyles'

import { Button, DeleteButton, UpdateButton, AddButton } from '../../components/Button'
import { InfoButton } from '../../components/InfoButton'
import { Input, SearchInput, PasswordInput, EmailInput } from '../../components/Input'
import { Card } from '../../components/Card'
import { Badge } from '../../components/Badge'
import { Checkbox } from '../../components/Checkbox'
import { DropdownCheckbox } from '../../components/DropdownCheckbox'
import { Header } from '../../components/Header'
import { Table } from '../../components/Table'
import { Select } from '../../components/Select'
import { Footer } from '../../components/Footer'
import { ServiceDocument } from '../../components/ServiceDocument'
import { Sidebar } from '../../components/Sidebar'
import { LanguageToggle, type SiteLanguage } from '../../components/LanguageToggle'
import { Alert } from '../../components/Alert'
import { Dialog } from '../../components/Dialog'
import { Drawer } from '../../components/Drawer'
import { EmptyState } from '../../components/EmptyState'
import { FormField } from '../../components/FormField'
import { Progress } from '../../components/Progress'
import { Stepper } from '../../components/Stepper'

injectGlobalStyles()

// Local primitives — structural wrappers for the preview only
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section style={layout.section}>
    <h2 style={layout.sectionTitle}>{title}</h2>
    {children}
  </section>
)

const Group = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={layout.group}>
    <p style={layout.groupLabel}>{label}</p>
    {children}
  </div>
)

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSidebarItem, setActiveSidebarItem] = useState('overview')
  const [siteLanguage, setSiteLanguage] = useState<SiteLanguage>('pt-BR')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [previewStep, setPreviewStep] = useState(0)
  const [selectedOption, setSelectedOption] = useState('basic')
  const [showWarning, setShowWarning] = useState(true)

  return (
    <>

      <div style={layout.page}>
        <h1 style={layout.pageTitle}>belagio-styles-lib</h1>
        <Section title="Scoped consumer theme">
          <div style={{
            padding: 24, background: '#f1ede7',
            '--belagio-color-primary': '#0b0b0c',
            '--belagio-color-on-primary': '#ffffff',
            '--belagio-color-secondary': '#eae5dc',
            '--belagio-color-on-secondary': '#0b0b0c',
            '--belagio-color-surface': '#ffffff',
            '--belagio-color-text': '#0b0b0c',
            '--belagio-color-secondary-text': '#625f59',
            '--belagio-color-border': '#d7d1c8',
            '--belagio-color-focus-ring': '#536a1c',
          } as React.CSSProperties}>
            <Button leftIcon="+">Primary</Button>{' '}
            <Button variant="secondary">Secondary</Button>{' '}
            <Button variant="ghost" loading loadingText="Working">Continue</Button>
            <Card title="Themed card" description="Uses the same public component." style={{ marginTop: 16 }} />
          </div>
        </Section>
        <Section title="Forms and feedback">
          <Group label="Native checkbox states and bulk selection">
            <Checkbox label="Include archives" description="Search supported archive files." defaultChecked />
            <Checkbox label="Some folders selected" indeterminate />
            <DropdownCheckbox label="Categories" options={[{ value: 'documents', label: 'Documents' }, { value: 'photos', label: 'Photos' }, { value: 'locked', label: 'Unavailable', disabled: true }]} selectAll selectAllLabel="Select all" clearLabel="Clear selection" />
          </Group>
          <Group label="Known and unknown progress">
            <Progress label="Processing" value={3} max={100} size="sm" tone="primary" />
            <Progress label="Discovering" indeterminate size="md" />
            <EmptyState role="status" title="No results" description="Change the filters." size="compact" action={<Button variant="secondary">Reset</Button>} />
          </Group>
        </Section>
        <Section title="Navigation and overlays">
          <Stepper label="Example workflow" steps={[{ label: 'Choose' }, { label: 'Review' }, { label: 'Finish', disabled: previewStep < 1 }]} activeStep={previewStep} onStepChange={setPreviewStep} />
          <Button variant="secondary" onClick={() => setDrawerOpen(true)}>Open filters</Button>
          <Drawer open={drawerOpen} title="Filters" description="Refine this example." onClose={() => setDrawerOpen(false)} footer={<Button onClick={() => setDrawerOpen(false)}>Apply</Button>}>
            <Checkbox label="Include completed items" />
          </Drawer>
        </Section>
        <Section title="Reusable compositions">
          <Group label="Semantic badges and selectable options">
            <Badge tone="success">Ready</Badge>{' '}<Badge tone="warning" size="sm">Pending</Badge>{' '}<Badge tone="error" variant="solid">Failed</Badge>
            <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
              {['basic', 'extended'].map(option => <label key={option} style={{ flex: 1 }}>
                <Card hasHeader title={option === 'basic' ? 'Basic' : 'Extended'} style={{ border: selectedOption === option ? '2px solid var(--belagio-color-primary, #305CDE)' : undefined }}>
                  <input type="radio" name="preview-option" value={option} checked={selectedOption === option} onChange={() => setSelectedOption(option)} /> {option}
                </Card>
              </label>)}
            </div>
          </Group>
          <Group label="Summary metric composed from Card">
            <Card hasHeader title="Total records"><strong>12,480</strong><p>Updated just now</p></Card>
          </Group>
        </Section>
        <p style={layout.subtitle}>Typescript Styles Library · Montserrat Bold · CSS-in-JS</p>

        {sidebarOpen && (
          <>
            <button
              type="button"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 4,
                border: 0,
                background: 'rgba(20, 33, 59, 0.32)',
                cursor: 'default',
              }}
            />
            <Sidebar
              id="preview-sidebar"
              items={[
                { id: 'overview', label: 'Overview', icon: '⌂' },
                { id: 'components', label: 'Components', icon: '▦' },
                { id: 'tokens', label: 'Design tokens', icon: '◈' },
                { id: 'documentation', label: 'Documentation', icon: '▤' },
              ]}
              activeItem={activeSidebarItem}
              onItemSelect={(id) => {
                setActiveSidebarItem(id)
                setSidebarOpen(false)
              }}
              brand={{ title: 'Belagio', subtitle: 'Styles Library', mark: 'B' }}
              status={{ label: 'Library ready', tone: 'success' }}
              profile={{ initials: 'DS', name: 'Design system', description: 'Preview workspace' }}
            />
          </>
        )}

        <Section title="Header">
          <Group label="Icon + title + location + actions">
            <Header
              title="Header Title"
              locationText="Las Vegas, US"
              actions={
                <>
                  <Button size="sm" variant="ghost">Login</Button>
                  <Button size="sm">Sign up</Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-controls="preview-sidebar"
                    aria-expanded={sidebarOpen}
                    onClick={() => setSidebarOpen((open) => !open)}
                  >
                    Sidebar
                  </Button>
                </>
              }
            />
          </Group>

          <Group label="Title only">
            <Header title="Header Title" />
          </Group>

          <Group label="Icon + title only">
            <Header
              icon="https://placehold.co/32x32/007AFF/FFFFFF?text=B"
              iconAlt="Belagio logo"
              title="Header Title"
            />
          </Group>

          <Group label="Right side only (location + actions)">
            <Header
              locationText="Rio de Janeiro, Brazil"
              actions={<DeleteButton size="sm">Delete</DeleteButton>}
            />
          </Group>
        </Section>

        <Section title="Language Toggle">
          <Group label="Choose the site language">
            <div style={layout.row}>
              <LanguageToggle
                value={siteLanguage}
                onChange={setSiteLanguage}
              />
            </div>
          </Group>
          <Group label="Small and disabled">
            <div style={layout.row}>
              <LanguageToggle size="sm" defaultValue="en-US" />
              <LanguageToggle disabled defaultValue="en-US" />
            </div>
          </Group>
        </Section>

        {/* ── Button ── */}
        <Section title="Button">
          <Group label="Variants">
            <div style={layout.row}>
              <Button variant="primary">Primary</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="success">Success</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </Group>

          <Group label="Sizes">
            <div style={layout.row}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </Group>

          <Group label="Disabled">
            <div style={layout.row}>
              <Button variant="primary" disabled>Primary</Button>
              <Button variant="danger"  disabled>Danger</Button>
              <Button variant="ghost"   disabled>Ghost</Button>
            </div>
          </Group>

          <Group label="Compositions">
            <div style={layout.row}>
              <DeleteButton>Delete</DeleteButton>
              <UpdateButton>Update</UpdateButton>
              <AddButton>Add</AddButton>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}>
                <Button>With details</Button>
                <InfoButton description="Explique aqui o que este botão faz." />
              </span>
            </div>
          </Group>
        </Section>

        {/* ── Input ── */}
        <Section title="Input">
          <Group label="Variants">
            <div style={layout.column}>
              <Input   label="Text"     placeholder="Type something..." />
              <SearchInput   label="Search" />
              <PasswordInput label="Password" />
              <EmailInput    label="Email" />
            </div>
          </Group>

          <Group label="Sizes">
            <div style={layout.column}>
              <Input size="sm" placeholder="Small" />
              <Input size="md" placeholder="Medium" />
              <Input size="lg" placeholder="Large" />
            </div>
          </Group>

          <Group label="Disabled">
            <div style={layout.column}>
              <Input placeholder="Disabled input" disabled />
            </div>
          </Group>
        </Section>

        <Section title="Dropdown Checkbox">
          <Group label="Controlled selection with selected values">
            <div style={layout.column}>
              <DropdownCheckbox
                label="Teams"
                options={[
                  { value: 'design', label: 'Design' },
                  { value: 'engineering', label: 'Engineering' },
                  { value: 'operations', label: 'Operations' },
                ]}
                defaultValue={['design']}
                onChange={(values) => console.log('Selected teams:', values)}
              />
              <DropdownCheckbox
                label="Disabled example"
                options={[{ value: 'disabled', label: 'Unavailable option', disabled: true }]}
                disabled
              />
            </div>
          </Group>
        </Section>

        <Section title="Workflow primitives">
          <Group label="Form field, callout, progress and steps">
            <div style={layout.column}>
              <FormField label="Output folder" description="Choose where recovered files will be saved." required>
                <Input placeholder="Select a folder" />
              </FormField>
              {showWarning && <Alert tone="warning" title="Review the result" onClose={() => setShowWarning(false)}>Some disk areas could not be validated.</Alert>}
              <Progress label="Scan progress" value={80} max={100} />
              <Stepper label="Recovery workflow" activeStep={1} steps={[
                { label: 'Select disk' },
                { label: 'Choose files' },
                { label: 'Recover' },
              ]} />
              <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
              <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Confirm recovery" description="Review your choices before starting.">
                <Button onClick={() => setDialogOpen(false)}>Continue</Button>
              </Dialog>
            </div>
          </Group>
          <Group label="Generic empty state">
            <EmptyState title="No files selected" description="Choose files from the catalog to continue." action={<Button variant="ghost">Browse files</Button>} />
          </Group>
        </Section>

        {/* ── Card ── */}
        <Section title="Card">
          <Group label="Variants">
            <div style={layout.row}>
              <Card variant="flat"     title="Flat"     description="No shadow, subtle border." />
              <Card variant="raised"   title="Raised"   description="Default shadow." />
              <Card variant="elevated" title="Elevated" description="Pronounced shadow." />
            </div>
          </Group>
 
          <Group label="Sizes">
            <div style={layout.row}>
              <Card size="sm" title="Small" description="Small Card" />
              <Card size="md" title="Medium" description="Medium Card" />
              <Card size="lg" title="Large" description="Large Card" />
            </div>
          </Group>
 
          <Group label="With header (hasHeader)">
            <div style={layout.row}>
              <Card
                hasHeader
                title="Card Title"
                description="Header with title only."
              />
              <Card
                hasHeader
                title="Card Title"
                headerIcon="https://placehold.co/40x40/305CDE/FFFFFF?text=B"
                headerIconAlt="App icon"
                description="Header with icon and title."
              />
            </div>
          </Group>
 
          <Group label="Clickable">
            <div style={layout.row}>
              <Card
                title="Clickable card"
                description="Hover to see elevation. Click to fire onClick."
                onClick={() => alert('Card clicked!')}
              />
            </div>
          </Group>
 
          <Group label="Disabled">
            <div style={layout.row}>
              <Card title="Disabled card" description="No interaction." disabled />
            </div>
          </Group>
        </Section>

        <Section title="Table">
          <Group label="Title + columns + rows + actions">
            <Table
              title="Service Order Items"
              columns={[
                { key: 'type',        label: 'Type',       width: '16rem' },
                { key: 'description', label: 'Description' },
                { key: 'qty',         label: 'Qty',        width: '9rem',  align: 'right' },
                { key: 'unitPrice',   label: 'Unit Price', width: '14rem', align: 'right' },
                { key: 'total',       label: 'Total',      width: '12rem', align: 'right' },
              ]}
              rows={[
                {
                  id: 1,
                  cells: {
                    type:        <Select options={[{ value: 'service', label: 'Service' }, { value: 'product', label: 'Product' }]} defaultValue="service" aria-label="Type" />,
                    description: <Input placeholder="Ex: Oil change" aria-label="Description" />,
                    qty:         <Input type="number" placeholder="1" aria-label="Qty" />,
                    unitPrice:   <Input placeholder="0.00" aria-label="Unit price" />,
                    total:       'R$ 0,00',
                  },
                },
                {
                  id: 2,
                  cells: {
                    type:        <Select options={[{ value: 'service', label: 'Service' }, { value: 'product', label: 'Product' }]} defaultValue="product" aria-label="Type" />,
                    description: <Input placeholder="Ex: 5W30 Oil" aria-label="Description" />,
                    qty:         <Input type="number" placeholder="1" aria-label="Qty" />,
                    unitPrice:   <Input placeholder="0.00" aria-label="Unit price" />,
                    total:       'R$ 0,00',
                  },
                },
              ]}
              actions={<Button size="sm" onClick={() => alert('Add item')}>+ Add Item</Button>}
            />
          </Group>
 
          <Group label="Text-only rows">
            <Table
              columns={[
                { key: 'name',   label: 'Name' },
                { key: 'role',   label: 'Role',   width: '16rem' },
                { key: 'status', label: 'Status', width: '12rem', align: 'center' },
              ]}
              rows={[
                { id: 1, cells: { name: 'Alice', role: 'Engineer',     status: 'Active'   } },
                { id: 2, cells: { name: 'Bob',   role: 'Designer',     status: 'Active'   } },
                { id: 3, cells: { name: 'Carol', role: 'Product Lead', status: 'On leave' } },
                { id: 4, cells: { name: 'Dave',  role: 'Engineer',     status: 'Active'   } },
              ]}
            />
          </Group>
 
          <Group label="Empty state">
            <Table
              title="Empty Table"
              columns={[
                { key: 'name',   label: 'Name' },
                { key: 'status', label: 'Status', width: '12rem' },
                { key: 'date',   label: 'Date',   width: '14rem', align: 'right' },
              ]}
              rows={[]}
              emptyMessage="No records found."
            />
          </Group>
        </Section>
 
         <Section title="Footer">
          <Group label="Footer + text on right, left and center">
            <Footer
              left={['belagiosystems@gmail.com']}
              center={['© 2026 belagio-styles-lib', 'All rights reserved']}
              right={['Las Vegas, US']}
          />
          </Group>
         </Section>

         <Section title="Service Order Document">
          <Group label="Service order example">
            <ServiceDocument
              companyName="Belagio Systems"
              tagline="IT Services"
              contactLines={['3570 S Las Vegas Blvd — Las Vegas, US', '(+1) 866-227-5938']}
              documentTitle="Service Order"
              printTitle="Belagio_ServiceOrder.pdf"
              meta={[
                { label: 'Date / Time', value: '2026-01-15 09:30' },
                { label: 'Payment',     value: 'Credit Card' },
              ]}
              sections={[
                {
                  title: 'Client',
                  columns: [
                    { key: 'field', label: 'Field', width: '30%' },
                    { key: 'value', label: 'Value' },
                  ],
                  rows: [
                    { id: 1, cells: { field: 'Name',  value: 'Stu Price'      } },
                    { id: 2, cells: { field: 'Phone', value: '(+1) 555-1234' } },
                  ],
                },
                {
                  title: 'Items',
                  columns: [
                    { key: 'type',        label: 'Type'                              },
                    { key: 'description', label: 'Description'                       },
                    { key: 'qty',         label: 'Qty',        align: 'right' as const },
                    { key: 'unit',        label: 'Unit Price', align: 'right' as const },
                    { key: 'total',       label: 'Total',      align: 'right' as const },
                  ],
                  rows: [
                    { id: 1, cells: { type: 'Service', description: 'Oil change', qty: 1, unit: 'R$ 80,00',  total: 'R$ 80,00'  } },
                    { id: 2, cells: { type: 'Product', description: '5W30 Oil',   qty: 4, unit: 'R$ 25,00',  total: 'R$ 100,00' } },
                  ],
                },
              ]}
              footerText="Belagio Systems — Las Vegas, US — (+1) 866-227-5938"
            />
          </Group>
        </Section>


      </div>
    </>
  )
}
