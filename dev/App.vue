<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Block, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, CheckboxGroup, Code, Columns, Container, ContainerFull, ContainerNarrow, Dropdown,
  FileInput, Header, Hero, Input, InputGroup, Label, LeftDrawer, Modal, Navbar,
  Notification, Pagination, Pre, ProgressBar, RadioButton, RadioGroup, Select, Table, Tabs,
  Tag, Textarea, Title,
} from '../src/index.ts'

const codes: Record<string, string> = {
  button: '<Button>Default</Button>\n<Button variant="success">Success</Button>\n<Button variant="destructive">Destructive</Button>\n<Button variant="outline">Outline</Button>\n<Button size="sm">Small</Button>\n<Button size="lg">Large</Button>',
  tabs: '<Tabs v-model="activeTab" :tabs="tabs" />',
  navbar: '<Navbar fixed>\n  <Header :level="3">Title</Header>\n</Navbar>',
  pagination: '<Pagination :total="10" v-model="page" />',
  modal: '<Button @click="modalOpen = true">Open</Button>\n<Modal :open="modalOpen" title="Title" @close="modalOpen = false">\n  <p>Body</p>\n  <template #footer>\n    <Button @click="modalOpen = false">Close</Button>\n  </template>\n</Modal>',
  input: '<Input v-model="name" placeholder="Enter name" />\n<Input type="email" placeholder="Email" />\n<Input placeholder="Disabled" disabled />\n<Input placeholder="Error" error="Required field" />',
  textarea: '<Textarea placeholder="Multi-line..." />\n<Textarea :rows="6" />\n<Textarea disabled />',
  file: '<FileInput label="Upload" accept=".pdf" />\n<FileInput label="Images" accept="image/*" multiple />',
  'input-group': '<InputGroup pre="$" post=".00">\n  <Input placeholder="Amount" />\n</InputGroup>\n<InputGroup pre="https://">\n  <Input placeholder="domain.com" />\n</InputGroup>',
  label: '<Label htmlFor="name">Name</Label>\n<Input id="name" />',
  select: '<Select v-model="value" :options="options" />',
  dropdown: '<Dropdown v-model="value" :items="items" label="Country" />',
  checkbox: '<Checkbox v-model="val" label="I agree" />\n<Checkbox label="Disabled" disabled />',
  'checkbox-group': '<CheckboxGroup v-model="selected" :options="options" />',
  radio: '<RadioButton value="a" label="Option A" />',
  'radio-group': '<RadioGroup v-model="value" :options="options" />',
  table: '<Table :columns="columns" :data="data" />',
  card: '<Card>\n  <CardHeader>\n    <CardTitle>Title</CardTitle>\n    <CardDescription>Desc</CardDescription>\n  </CardHeader>\n  <CardContent>Content</CardContent>\n  <CardFooter>\n    <Button>Action</Button>\n  </CardFooter>\n</Card>',
  code: '<Code inline>npm install effus-ui</Code>\n<Code>const x = 1</Code>',
  pre: '<Pre>{\n    "name": "effus-ui",\n    "version": "0.1.0"\n  }\n</Pre>',
  block: '<Block title="Title">Content</Block>\n<Block variant="primary">Content</Block>\n<Block variant="muted">Content</Block>',
  notification: '<Notification variant="info">Message</Notification>\n<Notification variant="success" closable>Success</Notification>\n<Notification variant="error">Error</Notification>',
  progress: '<ProgressBar :value="50" variant="primary" showLabel />',
  tag: '<Tag>Default</Tag>\n<Tag variant="primary">Primary</Tag>\n<Tag closable>Closable</Tag>',
  title: '<Title title="Page Title" subtitle="Description" />\n<Title title="Large" size="lg" />',
  header: '<Header :level="1">Heading 1</Header>\n<Header :level="2">Heading 2</Header>',
  container: '<Container size="sm">Narrow</Container>\n<Container size="lg">Wide</Container>\n<Container size="full">Full</Container>',
  'containers-named': '<ContainerNarrow>Content</ContainerNarrow>\n<Container>Content</Container>\n<ContainerFull>Content</ContainerFull>',
  columns: '<Columns :cols="3" gap="lg">\n  <div>Col 1</div>\n  <div>Col 2</div>\n  <div>Col 3</div>\n</Columns>',
  hero: '<Hero title="Title" description="Description" />',
}

const notifications = ref([
  { id: 1, text: 'Info notification — for general messages.', variant: 'info' as const },
  { id: 2, text: 'Success notification — operation completed.', variant: 'success' as const },
  { id: 3, text: 'Warning notification — check this out.', variant: 'warning' as const },
  { id: 4, text: 'Error notification — something went wrong.', variant: 'error' as const },
])

function closeNotification(id: number) {
  notifications.value = notifications.value.filter(n => n.id !== id)
}

function copyCode(key: string) {
  navigator.clipboard.writeText(codes[key])
  copied.value = key
}

const groups = [
  {
    name: 'Actions',
    items: [
      { id: 'button', label: 'Button' },
    ],
  },
  {
    name: 'Navigation',
    items: [
      { id: 'tabs', label: 'Tabs' },
      { id: 'navbar', label: 'Navbar' },
      { id: 'pagination', label: 'Pagination' },
      { id: 'modal', label: 'Modal' },
    ],
  },
  {
    name: 'Form Inputs',
    items: [
      { id: 'input', label: 'Input' },
      { id: 'textarea', label: 'Textarea' },
      { id: 'file', label: 'FileInput' },
      { id: 'input-group', label: 'InputGroup' },
      { id: 'select', label: 'Select' },
      { id: 'dropdown', label: 'Dropdown' },
      { id: 'label', label: 'Label' },
      { id: 'checkbox', label: 'Checkbox' },
      { id: 'checkbox-group', label: 'CheckboxGroup' },
      { id: 'radio', label: 'RadioButton' },
      { id: 'radio-group', label: 'RadioGroup' },
    ],
  },
  {
    name: 'Data Display',
    items: [
      { id: 'code', label: 'Code' },
      { id: 'pre', label: 'Pre' },
      { id: 'table', label: 'Table' },
      { id: 'card', label: 'Card' },
      { id: 'block', label: 'Block' },
      { id: 'notification', label: 'Notification' },
      { id: 'progress', label: 'ProgressBar' },
      { id: 'tag', label: 'Tag' },
      { id: 'title', label: 'Title' },
      { id: 'header', label: 'Header' },
    ],
  },
  {
    name: 'Layout',
    items: [
      { id: 'container', label: 'Container' },
      { id: 'containers-named', label: 'Container Variants' },
      { id: 'columns', label: 'Columns' },
      { id: 'hero', label: 'Hero' },
    ],
  },
]

const expandedGroups = ref<string[]>(groups.map(g => g.name))
const activeSection = ref('button')

function toggleGroup(name: string) {
  const idx = expandedGroups.value.indexOf(name)
  if (idx > -1) {
    expandedGroups.value.splice(idx, 1)
  } else {
    expandedGroups.value.push(name)
  }
}

function scrollTo(id: string) {
  activeSection.value = id
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const name = ref('')
const email = ref('')
const country = ref('')
const countries = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'de', label: 'Germany' },
]
const checkboxValue = ref(false)
const checkboxGroup = ref<string[]>([])
const checkboxOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Orange' },
]
const radioValue = ref('a')
const radioOptions = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
  { value: 'c', label: 'Option C' },
]
const price = ref('')
const activeTab = ref('general')
const page = ref(1)
const modalOpen = ref(false)
const copied = ref('')
const tabs = [
  { value: 'general', label: 'General' },
  { value: 'security', label: 'Security' },
  { value: 'notifications', label: 'Notifications' },
]
const tableColumns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role', align: 'center' as const },
  { key: 'status', label: 'Status', align: 'right' as const },
]
const tableData = [
  { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { name: 'Bob Wilson', email: 'bob@example.com', role: 'Editor', status: 'Inactive' },
]
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar fixed>
      <div class="flex items-center gap-2">
        <Header :level="3">Effus UI</Header>
      </div>
    </Navbar>

    <aside class="sidebar">
      <div
        v-for="group in groups"
        :key="group.name"
        class="sidebar-group"
      >
        <div
          class="sidebar-group-header"
          @click="toggleGroup(group.name)"
        >
          <span class="sidebar-arrow" :class="{ 'sidebar-arrow--open': expandedGroups.includes(group.name) }">▶</span>
          <span class="sidebar-group-label">{{ group.name }}</span>
        </div>
        <div v-if="expandedGroups.includes(group.name)" class="sidebar-items">
          <div
            v-for="item in group.items"
            :key="item.id"
            class="sidebar-item"
            :class="{ 'sidebar-item--active': activeSection === item.id }"
            @click="scrollTo(item.id)"
          >
            {{ item.label }}
          </div>
        </div>
      </div>
    </aside>

    <main class="main-content">
      <Container size="lg" class="p-6">
        <section id="button" class="mb-8">
          <Header :level="2" class="mb-4">Button</Header>
          <Card>
            <CardContent class="flex flex-wrap gap-3">
              <Button>Default</Button>
              <Button variant="success">Success</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="active">Active</Button>
              <Button variant="outlined">Outlined</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('button')" :class="{ 'copied': copied === 'button' }">{{ copied === 'button' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Button&gt;Default&lt;/Button&gt;
&lt;Button variant="success"&gt;Success&lt;/Button&gt;
&lt;Button variant="destructive"&gt;Destructive&lt;/Button&gt;
&lt;Button variant="outline"&gt;Outline&lt;/Button&gt;
&lt;Button size="sm"&gt;Small&lt;/Button&gt;
&lt;Button size="lg"&gt;Large&lt;/Button&gt;</code></pre>
          </div>
        </section>

        <section id="tabs" class="mb-8">
          <Header :level="2" class="mb-4">Tabs</Header>
          <Card>
            <CardContent>
              <Tabs v-model="activeTab" :tabs="tabs" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('tabs')" :class="{ 'copied': copied === 'tabs' }">{{ copied === 'tabs' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Tabs v-model=&quot;activeTab&quot; :tabs=&quot;tabs&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="navbar" class="mb-8">
          <Header :level="2" class="mb-4">Navbar</Header>
          <Card>
            <CardContent>
              <p class="text-sm text-muted-foreground">Navbar is visible at the top of this page (sticky/fixed). See the dark bar above.</p>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('navbar')" :class="{ 'copied': copied === 'navbar' }">{{ copied === 'navbar' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Navbar fixed&gt;
  &lt;Header :level=&quot;3&quot;&gt;Title&lt;/Header&gt;
&lt;/Navbar&gt;</code></pre>
          </div>
        </section>

        <section id="pagination" class="mb-8">
          <Header :level="2" class="mb-4">Pagination</Header>
          <Card>
            <CardContent>
              <Pagination :total="10" v-model="page" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('pagination')" :class="{ 'copied': copied === 'pagination' }">{{ copied === 'pagination' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Pagination :total=&quot;10&quot; v-model=&quot;page&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="modal" class="mb-8">
          <Header :level="2" class="mb-4">Modal</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <Button @click="modalOpen = true">Open Modal</Button>
              <p class="text-sm text-muted-foreground">Modal sizes: sm, default, lg, full</p>
              <Modal :open="modalOpen" title="Modal Title" size="default" @close="modalOpen = false">
                <p class="text-sm text-muted-foreground">This is the modal body content. You can put anything here.</p>
                <template #footer>
                  <Button variant="outline" @click="modalOpen = false">Cancel</Button>
                  <Button @click="modalOpen = false">Confirm</Button>
                </template>
              </Modal>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('modal')" :class="{ 'copied': copied === 'modal' }">{{ copied === 'modal' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Button @click=&quot;modalOpen = true&quot;&gt;Open&lt;/Button&gt;
&lt;Modal :open=&quot;modalOpen&quot; title=&quot;Title&quot; @close=&quot;modalOpen = false&quot;&gt;
  &lt;p&gt;Body&lt;/p&gt;
  &lt;template #footer&gt;
    &lt;Button @click=&quot;modalOpen = false&quot;&gt;Close&lt;/Button&gt;
  &lt;/template&gt;
&lt;/Modal&gt;</code></pre>
          </div>
        </section>

        <section id="input" class="mb-8">
          <Header :level="2" class="mb-4">Input</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <Input v-model="name" placeholder="Text input" />
              <Input v-model="email" type="email" placeholder="Email input" />
              <Input v-model="price" type="number" placeholder="Number input" />
              <Input placeholder="Disabled input" disabled />
              <Input placeholder="Invalid input" error="This field is required" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('input')" :class="{ 'copied': copied === 'input' }">{{ copied === 'input' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Input v-model=&quot;name&quot; placeholder=&quot;Enter name&quot; /&gt;
&lt;Input type=&quot;email&quot; placeholder=&quot;Email&quot; /&gt;
&lt;Input placeholder=&quot;Disabled&quot; disabled /&gt;
&lt;Input placeholder=&quot;Error&quot; error=&quot;Required field&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="textarea" class="mb-8">
          <Header :level="2" class="mb-4">Textarea</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <Textarea placeholder="Multi-line text input..." />
              <Textarea placeholder="With custom rows" :rows="6" />
              <Textarea placeholder="Disabled textarea" disabled />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('textarea')" :class="{ 'copied': copied === 'textarea' }">{{ copied === 'textarea' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Textarea placeholder=&quot;Multi-line...&quot; /&gt;
&lt;Textarea :rows=&quot;6&quot; /&gt;
&lt;Textarea disabled /&gt;</code></pre>
          </div>
        </section>

        <section id="file" class="mb-8">
          <Header :level="2" class="mb-4">FileInput</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <FileInput label="Upload a document" accept=".pdf,.txt" />
              <FileInput label="Upload images" accept="image/*" multiple />
              <FileInput label="Disabled upload" disabled />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('file')" :class="{ 'copied': copied === 'file' }">{{ copied === 'file' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;FileInput label=&quot;Upload&quot; accept=&quot;.pdf&quot; /&gt;
&lt;FileInput label=&quot;Images&quot; accept=&quot;image/*&quot; multiple /&gt;</code></pre>
          </div>
        </section>

        <section id="input-group" class="mb-8">
          <Header :level="2" class="mb-4">InputGroup</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <InputGroup pre="$" post=".00">
                <Input placeholder="Amount" />
              </InputGroup>
              <InputGroup pre="https://">
                <Input placeholder="domain.com" />
              </InputGroup>
              <InputGroup post="@example.com">
                <Input placeholder="username" />
              </InputGroup>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('input-group')" :class="{ 'copied': copied === 'input-group' }">{{ copied === 'input-group' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;InputGroup pre=&quot;$&quot; post=&quot;.00&quot;&gt;
  &lt;Input placeholder=&quot;Amount&quot; /&gt;
&lt;/InputGroup&gt;
&lt;InputGroup pre=&quot;https://&quot;&gt;
  &lt;Input placeholder=&quot;domain.com&quot; /&gt;
&lt;/InputGroup&gt;</code></pre>
          </div>
        </section>

        <section id="label" class="mb-8">
          <Header :level="2" class="mb-4">Label</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <div class="flex flex-col gap-1">
                <Label htmlFor="demo-name">Full Name</Label>
                <Input id="demo-name" placeholder="Enter your name" />
              </div>
              <div class="flex flex-col gap-1">
                <Label htmlFor="demo-email">Email Address</Label>
                <Input id="demo-email" type="email" placeholder="Enter your email" />
              </div>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('label')" :class="{ 'copied': copied === 'label' }">{{ copied === 'label' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Label htmlFor=&quot;name&quot;&gt;Name&lt;/Label&gt;
&lt;Input id=&quot;name&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="select" class="mb-8">
          <Header :level="2" class="mb-4">Select</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <Select v-model="country" :options="countries" placeholder="Choose a country" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('select')" :class="{ 'copied': copied === 'select' }">{{ copied === 'select' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Select v-model=&quot;value&quot; :options=&quot;options&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="dropdown" class="mb-8">
          <Header :level="2" class="mb-4">Dropdown</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <Dropdown v-model="country" :items="countries" label="Country" variant="default" />
              <Dropdown v-model="country" :items="countries" label="Country" variant="outline" />
              <Dropdown v-model="country" :items="countries" label="Country" variant="ghost" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('dropdown')" :class="{ 'copied': copied === 'dropdown' }">{{ copied === 'dropdown' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Dropdown v-model=&quot;value&quot; :items=&quot;items&quot; label=&quot;Country&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="checkbox" class="mb-8">
          <Header :level="2" class="mb-4">Checkbox</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <Checkbox v-model="checkboxValue" label="I agree to the terms and conditions" />
              <Checkbox label="Disabled checkbox" disabled />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('checkbox')" :class="{ 'copied': copied === 'checkbox' }">{{ copied === 'checkbox' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Checkbox v-model=&quot;val&quot; label=&quot;I agree&quot; /&gt;
&lt;Checkbox label=&quot;Disabled&quot; disabled /&gt;</code></pre>
          </div>
        </section>

        <section id="checkbox-group" class="mb-8">
          <Header :level="2" class="mb-4">CheckboxGroup</Header>
          <Card>
            <CardContent>
              <CheckboxGroup v-model="checkboxGroup" :options="checkboxOptions" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('checkbox-group')" :class="{ 'copied': copied === 'checkbox-group' }">{{ copied === 'checkbox-group' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;CheckboxGroup v-model=&quot;selected&quot; :options=&quot;options&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="radio" class="mb-8">
          <Header :level="2" class="mb-4">RadioButton</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <RadioButton value="a" label="Option A" />
              <RadioButton value="b" label="Option B" />
              <RadioButton value="c" label="Option C (disabled)" disabled />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('radio')" :class="{ 'copied': copied === 'radio' }">{{ copied === 'radio' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;RadioButton value=&quot;a&quot; label=&quot;Option A&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="radio-group" class="mb-8">
          <Header :level="2" class="mb-4">RadioGroup</Header>
          <Card>
            <CardContent>
              <RadioGroup v-model="radioValue" :options="radioOptions" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('radio-group')" :class="{ 'copied': copied === 'radio-group' }">{{ copied === 'radio-group' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;RadioGroup v-model=&quot;value&quot; :options=&quot;options&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="table" class="mb-8">
          <Header :level="2" class="mb-4">Table</Header>
          <Card>
            <CardContent>
              <Table :columns="tableColumns" :data="tableData" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('table')" :class="{ 'copied': copied === 'table' }">{{ copied === 'table' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Table :columns=&quot;columns&quot; :data=&quot;data&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="code" class="mb-8">
          <Header :level="2" class="mb-4">Code</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <p class="text-sm text-muted-foreground">Inline code: <Code inline>npm run build</Code> inside text.</p>
              <Code copy>const greeting = 'Hello, world!'
console.log(greeting)</Code>
              <Code copy>npm install effus-ui</Code>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('code')" :class="{ 'copied': copied === 'code' }">{{ copied === 'code' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Code inline&gt;npm install effus-ui&lt;/Code&gt;
&lt;Code&gt;const x = 1&lt;/Code&gt;</code></pre>
          </div>
        </section>

        <section id="pre" class="mb-8">
          <Header :level="2" class="mb-4">Pre</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <Pre>{
  "name": "effus-ui",
  "version": "0.1.0",
  "private": false
}</Pre>
              <Pre>function hello() {
  return 'world'
}</Pre>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('pre')" :class="{ 'copied': copied === 'pre' }">{{ copied === 'pre' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Pre&gt;
  {
    &quot;name&quot;: &quot;effus-ui&quot;
  }
&lt;/Pre&gt;</code></pre>
          </div>
        </section>

        <section id="card" class="mb-8">
          <Header :level="2" class="mb-4">Card</Header>
          <div class="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>Basic card with header, content, and footer.</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-2">
                <p class="text-sm text-muted-foreground m-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <p class="text-sm text-muted-foreground m-0">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Confirm</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Media & Tags</CardTitle>
                <CardDescription>Card with image placeholder, tags, and grid layout.</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-3 pb-4">
                <div class="card-media-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="card-media-icon">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                  </svg>
                </div>
                <Columns :cols="4" gap="sm">
                  <div class="card-grid-item">
                    <span class="card-stat-desc">total views this month across all posts</span>
                    <span class="card-stat-label">Views</span>
                    <span class="card-stat-value">2.4K</span>
                  </div>
                  <div class="card-grid-item">
                    <span class="card-stat-desc">new comments from your followers this week</span>
                    <span class="card-stat-label">Comments</span>
                    <span class="card-stat-value">48</span>
                  </div>
                  <div class="card-grid-item">
                    <span class="card-stat-desc">times shared in the last 7 days</span>
                    <span class="card-stat-label">Shares</span>
                    <span class="card-stat-value">12</span>
                  </div>
                  <div class="card-grid-item">
                    <span class="card-stat-desc">positive feedback based on 142 reviews</span>
                    <span class="card-stat-label">Rating</span>
                    <span class="card-stat-value">96%</span>
                  </div>
                </Columns>
                <div class="flex flex-wrap gap-2">
                  <Tag variant="primary">Design</Tag>
                  <Tag variant="success">Vue</Tag>
                  <Tag variant="warning">CSS</Tag>
                  <Tag closable>Filter</Tag>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Form Card</CardTitle>
                <CardDescription>Card containing form inputs.</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-3">
                <div class="flex flex-col gap-1">
                  <Label htmlFor="card-name">Name</Label>
                  <Input id="card-name" placeholder="Enter your name" />
                </div>
                <div class="flex flex-col gap-1">
                  <Label htmlFor="card-email">Email</Label>
                  <Input id="card-email" type="email" placeholder="Enter your email" />
                </div>
                <div class="flex flex-col gap-1">
                  <Label htmlFor="card-country">Country</Label>
                  <Select id="card-country" v-model="country" :options="countries" placeholder="Select country" />
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Reset</Button>
                <Button>Submit</Button>
              </CardFooter>
            </Card>
          </div>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('card')" :class="{ 'copied': copied === 'card' }">{{ copied === 'card' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Card&gt;
  &lt;CardHeader&gt;
    &lt;CardTitle&gt;Title&lt;/CardTitle&gt;
    &lt;CardDescription&gt;Desc&lt;/CardDescription&gt;
  &lt;/CardHeader&gt;
  &lt;CardContent&gt;Content&lt;/CardContent&gt;
  &lt;CardFooter&gt;
    &lt;Button&gt;Action&lt;/Button&gt;
  &lt;/CardFooter&gt;
&lt;/Card&gt;</code></pre>
          </div>
        </section>

        <section id="block" class="mb-8">
          <Header :level="2" class="mb-4">Block</Header>
          <div class="flex flex-col gap-4">
            <Block title="Default Block">
              <p class="text-sm text-muted-foreground">This is a default block with a title and body content.</p>
            </Block>
            <Block title="Primary Block" variant="primary">
              <p class="text-sm text-muted-foreground">A block with primary border.</p>
            </Block>
            <Block variant="muted">
              <p class="text-sm text-muted-foreground">A muted block without a title.</p>
            </Block>
          </div>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('block')" :class="{ 'copied': copied === 'block' }">{{ copied === 'block' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Block title=&quot;Title&quot;&gt;Content&lt;/Block&gt;
&lt;Block variant=&quot;primary&quot;&gt;Content&lt;/Block&gt;
&lt;Block variant=&quot;muted&quot;&gt;Content&lt;/Block&gt;</code></pre>
          </div>
        </section>

        <section id="notification" class="mb-8">
          <Header :level="2" class="mb-4">Notification</Header>
          <div class="flex flex-col gap-3">
            <Notification
              v-for="n in notifications"
              :key="n.id"
              :variant="n.variant"
              :closable="true"
              @close="closeNotification(n.id)"
            >
              {{ n.text }}
            </Notification>
            <Notification variant="info" :closable="false">
              This notification cannot be dismissed.
            </Notification>
          </div>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('notification')" :class="{ 'copied': copied === 'notification' }">{{ copied === 'notification' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Notification variant=&quot;info&quot;&gt;Message&lt;/Notification&gt;
&lt;Notification variant=&quot;success&quot; closable&gt;Success&lt;/Notification&gt;
&lt;Notification variant=&quot;error&quot;&gt;Error&lt;/Notification&gt;</code></pre>
          </div>
        </section>

        <section id="progress" class="mb-8">
          <Header :level="2" class="mb-4">ProgressBar</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <ProgressBar :value="25" variant="default" showLabel />
              <ProgressBar :value="50" variant="primary" showLabel />
              <ProgressBar :value="75" variant="success" showLabel />
              <ProgressBar :value="40" variant="warning" showLabel />
              <ProgressBar :value="90" variant="error" showLabel />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('progress')" :class="{ 'copied': copied === 'progress' }">{{ copied === 'progress' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;ProgressBar :value=&quot;50&quot; variant=&quot;primary&quot; showLabel /&gt;</code></pre>
          </div>
        </section>

        <section id="tag" class="mb-8">
          <Header :level="2" class="mb-4">Tag</Header>
          <Card>
            <CardContent class="flex flex-wrap gap-3">
              <Tag>Default</Tag>
              <Tag variant="primary">Primary</Tag>
              <Tag variant="success">Success</Tag>
              <Tag variant="warning">Warning</Tag>
              <Tag variant="error">Error</Tag>
              <Tag variant="primary" closable>Closable</Tag>
              <Tag variant="success" closable>Done</Tag>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('tag')" :class="{ 'copied': copied === 'tag' }">{{ copied === 'tag' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Tag&gt;Default&lt;/Tag&gt;
&lt;Tag variant=&quot;primary&quot;&gt;Primary&lt;/Tag&gt;
&lt;Tag closable&gt;Closable&lt;/Tag&gt;</code></pre>
          </div>
        </section>

        <section id="title" class="mb-8">
          <Header :level="2" class="mb-4">Title</Header>
          <Card>
            <CardContent class="flex flex-col gap-6">
              <Title title="Page Title" subtitle="This is a subtitle that describes the page content in more detail." />
              <Title title="Large Section Title" subtitle="A larger title variant for important sections." size="lg" />
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('title')" :class="{ 'copied': copied === 'title' }">{{ copied === 'title' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Title title=&quot;Page Title&quot; subtitle=&quot;Description&quot; /&gt;
&lt;Title title=&quot;Large&quot; size=&quot;lg&quot; /&gt;</code></pre>
          </div>
        </section>

        <section id="header" class="mb-8">
          <Header :level="2" class="mb-4">Header</Header>
          <Card>
            <CardContent class="space-y-4">
              <Header :level="1">Heading 1</Header>
              <Header :level="2">Heading 2</Header>
              <Header :level="3">Heading 3</Header>
              <Header :level="4">Heading 4</Header>
              <Header :level="5">Heading 5</Header>
              <Header :level="6">Heading 6</Header>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('header')" :class="{ 'copied': copied === 'header' }">{{ copied === 'header' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Header :level=&quot;1&quot;&gt;Heading 1&lt;/Header&gt;
&lt;Header :level=&quot;2&quot;&gt;Heading 2&lt;/Header&gt;</code></pre>
          </div>
        </section>

        <section id="container" class="mb-8">
          <Header :level="2" class="mb-4">Container</Header>
          <Card>
            <CardContent>
              <p class="text-sm text-muted-foreground">Container wraps content with responsive max-width. Sizes: sm, default, lg, xl, full.</p>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('container')" :class="{ 'copied': copied === 'container' }">{{ copied === 'container' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Container size=&quot;sm&quot;&gt;Narrow&lt;/Container&gt;
&lt;Container size=&quot;lg&quot;&gt;Wide&lt;/Container&gt;
&lt;Container size=&quot;full&quot;&gt;Full&lt;/Container&gt;</code></pre>
          </div>
        </section>

        <section id="containers-named" class="mb-8">
          <Header :level="2" class="mb-4">Container Variants</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <div class="outline-section">
                <span class="outline-label">ContainerNarrow</span>
                <ContainerNarrow>
                  <div class="demo-inner">max-w-4xl</div>
                </ContainerNarrow>
              </div>
              <div class="outline-section">
                <span class="outline-label">Container (default)</span>
                <Container>
                  <div class="demo-inner">max-w-7xl</div>
                </Container>
              </div>
              <div class="outline-section">
                <span class="outline-label">ContainerFull</span>
                <ContainerFull>
                  <div class="demo-inner">max-w-full</div>
                </ContainerFull>
              </div>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('containers-named')" :class="{ 'copied': copied === 'containers-named' }">{{ copied === 'containers-named' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;ContainerNarrow&gt;Content&lt;/ContainerNarrow&gt;
&lt;Container&gt;Content&lt;/Container&gt;
&lt;ContainerFull&gt;Content&lt;/ContainerFull&gt;</code></pre>
          </div>
        </section>

        <section id="columns" class="mb-8">
          <Header :level="2" class="mb-4">Columns</Header>
          <Card>
            <CardContent class="flex flex-col gap-4">
              <p class="text-sm text-muted-foreground">Responsive CSS grid with configurable columns and gap.</p>
              <Columns :cols="3" gap="default">
                <div class="demo-col">Column 1</div>
                <div class="demo-col">Column 2</div>
                <div class="demo-col">Column 3</div>
              </Columns>
              <Columns :cols="4" gap="sm">
                <div class="demo-col">Col 1</div>
                <div class="demo-col">Col 2</div>
                <div class="demo-col">Col 3</div>
                <div class="demo-col">Col 4</div>
              </Columns>
              <Columns :cols="2" gap="lg">
                <div class="demo-col">Left column</div>
                <div class="demo-col">Right column</div>
              </Columns>
            </CardContent>
          </Card>
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('columns')" :class="{ 'copied': copied === 'columns' }">{{ copied === 'columns' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Columns :cols=&quot;3&quot; gap=&quot;lg&quot;&gt;
  &lt;div&gt;Col 1&lt;/div&gt;
  &lt;div&gt;Col 2&lt;/div&gt;
  &lt;div&gt;Col 3&lt;/div&gt;
&lt;/Columns&gt;</code></pre>
          </div>
        </section>

        <section id="hero" class="mb-8">
          <Header :level="2" class="mb-4">Hero</Header>
          <Hero title="Effus UI" description="Design tokens and Vue components — ready to use in your projects." />
          <div class="code-block-wrap">
            <button class="code-copy-btn" @click="copyCode('hero')" :class="{ 'copied': copied === 'hero' }">{{ copied === 'hero' ? 'Copied' : 'Copy' }}</button>
            <pre class="code-block"><code>&lt;Hero title=&quot;Title&quot; description=&quot;Description&quot; /&gt;</code></pre>
          </div>
        </section>
      </Container>
    </main>
  </div>
</template>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 4rem;
  width: 200px;
  height: calc(100vh - 4rem);
  background: var(--card);
  border-right: 1px solid var(--border);
  overflow-y: auto;
  padding: 12px 0;
  z-index: 40;
}

.sidebar-group {
  margin-bottom: 4px;
}

.sidebar-group-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted-foreground);
  transition: color 0.15s;
  user-select: none;
}

.sidebar-group-header:hover {
  color: var(--foreground);
}

.sidebar-arrow {
  font-size: 8px;
  transition: transform 0.15s;
  color: var(--muted-foreground);
}

.sidebar-arrow--open {
  transform: rotate(90deg);
}

.sidebar-group-label {
  flex: 1;
}

.sidebar-items {
  display: flex;
  flex-direction: column;
}

.sidebar-item {
  padding: 7px 16px 7px 32px;
  font-size: 13px;
  color: var(--foreground);
  cursor: pointer;
  transition: background 0.15s;
  border-left: 2px solid transparent;
}

.sidebar-item:hover {
  background: var(--muted);
}

.sidebar-item--active {
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  border-left-color: var(--accent);
  color: #fff;
  font-weight: 500;
}

.main-content {
  margin-left: 200px;
  padding-top: 4rem;
}

.code-block-wrap {
  position: relative;
  margin-top: 8px;
}

.code-block {
  padding: 14px 16px;
  margin: 0;
  background: #000;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  font-family: 'SF Mono', 'Fira Code', 'Consolas', monospace;
  color: #e0e0e0;
  border: 1px solid #222;
}

.code-copy-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 10px;
  font-size: 11px;
  font-family: inherit;
  background: #2a2a2a;
  color: #aaa;
  border: 1px solid #333;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s;
  z-index: 1;
}

.code-copy-btn:hover {
  background: #333;
  color: #fff;
}

.code-copy-btn.copied {
  background: #1a5a1a;
  color: #4ade80;
  border-color: #22c55e;
}

.demo-col {
  padding: 16px;
  background: var(--muted);
  border-radius: 6px;
  text-align: center;
  font-size: 13px;
  color: var(--foreground);
  border: 1px solid var(--border);
}

.outline-section {
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
}

.outline-label {
  display: block;
  padding: 6px 12px;
  font-size: 11px;
  font-weight: 600;
  color: var(--muted-foreground);
  background: var(--muted);
  border-bottom: 1px solid var(--border);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.demo-inner {
  padding: 20px;
  text-align: center;
  font-size: 13px;
  color: var(--muted-foreground);
}

.card-media-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 120px;
  background: var(--muted);
  border-radius: 6px;
  border: 1px solid var(--border);
}

.card-media-icon {
  width: 32px;
  height: 32px;
  color: var(--muted-foreground);
}

.card-grid-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 10px;
  background: var(--muted);
  border-radius: 6px;
}

.card-stat-value {
  font-size: 13px;
  font-weight: 700;
  color: var(--foreground);
  flex-shrink: 0;
}

.card-stat-label {
  font-size: 10px;
  color: var(--muted-foreground);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.card-stat-desc {
  font-size: 11px;
  color: var(--muted-foreground);
  opacity: 0.7;
  min-width: 0;
}
</style>
