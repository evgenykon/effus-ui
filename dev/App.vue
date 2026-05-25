<script setup lang="ts">
import { ref } from 'vue'
import {
  Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, CheckboxGroup, Container, Header, Hero, Input, InputGroup, Label,
  Navbar, RadioButton, RadioGroup, Select, Table, Tabs, LeftDrawer
} from '../src/index.ts'

const name = ref('')
const email = ref('')
const country = ref('')
const countries = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
]
const checkboxValue = ref(false)
const checkboxGroup = ref<string[]>([])
const checkboxOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
]
const radioValue = ref('a')
const radioOptions = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
]
const activeTab = ref('general')
const tabs = [
  { value: 'general', label: 'General' },
  { value: 'security', label: 'Security' },
]
const tableColumns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role', align: 'center' as const },
]
const tableData = [
  { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
]
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar fixed>
      <div class="flex items-center gap-2">
        <Header :level="3">Effus UI</Header>
      </div>
    </Navbar>

    <div class="pt-16">
      <Container class="p-8">
        <div class="grid grid-cols-2 gap-8">
          <section>
            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>All button variants</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-wrap gap-3">
                <Button>Default</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
              </CardContent>
            </Card>
          </section>

          <section>
            <Card>
              <CardHeader>
                <CardTitle>Inputs</CardTitle>
                <CardDescription>Form controls</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-4">
                <Label htmlFor="name">Name</Label>
                <Input v-model="name" id="name" placeholder="Enter name" />
                <Label htmlFor="email">Email</Label>
                <Input v-model="email" id="email" type="email" placeholder="Enter email" />
                <Label htmlFor="country">Country</Label>
                <Select v-model="country" id="country" :options="countries" placeholder="Select" />
              </CardContent>
            </Card>
          </section>

          <section>
            <Card>
              <CardHeader>
                <CardTitle>Selection</CardTitle>
                <CardDescription>Checkboxes & radios</CardDescription>
              </CardHeader>
              <CardContent class="flex flex-col gap-4">
                <Checkbox v-model="checkboxValue" label="I agree to terms" />
                <CheckboxGroup v-model="checkboxGroup" :options="checkboxOptions" />
                <RadioGroup v-model="radioValue" :options="radioOptions" />
                <InputGroup pre="$" post=".00">
                  <Input placeholder="0" />
                </InputGroup>
              </CardContent>
            </Card>
          </section>

          <section>
            <Card>
              <CardHeader>
                <CardTitle>Table</CardTitle>
                <CardDescription>Data display</CardDescription>
              </CardHeader>
              <CardContent>
                <Table :columns="tableColumns" :data="tableData" />
              </CardContent>
            </Card>
          </section>
        </div>

        <section class="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Tabs</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs v-model="activeTab" :tabs="tabs" />
              <p class="mt-4 text-sm text-muted-foreground">
                Active tab: {{ activeTab }}
              </p>
            </CardContent>
          </Card>
        </section>

        <section class="mt-8">
          <Hero title="Effus UI" description="Design tokens and Vue components" />
        </section>
      </Container>
    </div>
  </div>
</template>
