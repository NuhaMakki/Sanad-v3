import { useState } from 'react';
import { useAppStore } from '@/store';
import { Card } from '@/components/ui/Card';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { roleLabels } from '@/utils/labels';
import { formatNumber } from '@/utils/format';
import { Plus, Trash2, BookOpen } from 'lucide-react';

const tabs = [
  { id: 'users', label: 'المستخدمون' },
  { id: 'org', label: 'الكليات والأقسام' },
  { id: 'desks', label: 'الجهات والمسؤولون' },
  { id: 'routing', label: 'أنواع المشاكل والتوجيه' },
  { id: 'priority', label: 'قواعد الأولوية' },
  { id: 'forms', label: 'النماذج' },
  { id: 'knowledge', label: 'معرفة المساعد' },
];

export function ManagementPage() {
  const [active, setActive] = useState('users');
  const users = useAppStore((s) => s.users);
  const colleges = useAppStore((s) => s.colleges);
  const departments = useAppStore((s) => s.departments);
  const serviceDesks = useAppStore((s) => s.serviceDesks);
  const problemTypes = useAppStore((s) => s.problemTypes);
  const routingRules = useAppStore((s) => s.routingRules);
  const priorityRules = useAppStore((s) => s.priorityRules);
  const forms = useAppStore((s) => s.forms);
  const knowledgeSources = useAppStore((s) => s.knowledgeSources);
  const updatePriorityRule = useAppStore((s) => s.updatePriorityRule);
  const updateRoutingRule = useAppStore((s) => s.updateRoutingRule);
  const addKnowledgeSource = useAppStore((s) => s.addKnowledgeSource);
  const removeKnowledgeSource = useAppStore((s) => s.removeKnowledgeSource);
  const toggleForm = useAppStore((s) => s.toggleForm);
  const addForm = useAppStore((s) => s.addForm);
  const removeForm = useAppStore((s) => s.removeForm);

  const [newSource, setNewSource] = useState('');
  const [newForm, setNewForm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const filteredUsers = users.filter((u) => roleFilter === 'all' || u.role === roleFilter);

  return (
    <div className="space-y-5">
      <Tabs tabs={tabs} active={active} onChange={setActive} />

      {/* المستخدمون */}
      {active === 'users' && (
        <Card
          title={`المستخدمون (${formatNumber(filteredUsers.length)})`}
          action={
            <Select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="!w-40 !py-1.5">
              <option value="all">كل الأدوار</option>
              <option value="student">الطلاب</option>
              <option value="advisor">المرشدون</option>
              <option value="staff">الموظفون</option>
              <option value="admin">المديرون</option>
            </Select>
          }
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {filteredUsers.map((u) => (
              <div key={u.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                <Avatar name={u.name} color={u.avatarColor} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-slate-800">{u.name}</div>
                  <div className="text-xs text-slate-400">{u.universityId}</div>
                </div>
                <Badge className="bg-slate-100 text-slate-600">{roleLabels[u.role]}</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* الكليات والأقسام */}
      {active === 'org' && (
        <div className="grid gap-4 lg:grid-cols-3">
          {colleges.map((c) => (
            <Card key={c.id} title={c.name}>
              <ul className="space-y-2">
                {departments
                  .filter((d) => d.collegeId === c.id)
                  .map((d) => (
                    <li key={d.id} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700">
                      <BookOpen className="h-4 w-4 text-slate-400" />
                      {d.name}
                    </li>
                  ))}
              </ul>
            </Card>
          ))}
        </div>
      )}

      {/* الجهات */}
      {active === 'desks' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {serviceDesks.map((d) => {
            const staff = users.filter((u) => d.staffIds.includes(u.id));
            return (
              <Card key={d.id} title={d.name}>
                <p className="mb-3 text-sm text-slate-500">{d.description}</p>
                <div className="mb-3 text-xs text-slate-400">
                  الساعات المكتبية: {d.officeHours.from} — {d.officeHours.to}
                </div>
                <div className="space-y-2">
                  {staff.map((s) => (
                    <div key={s.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5">
                      <Avatar name={s.name} color={s.avatarColor} size="sm" />
                      <span className="flex-1 text-sm font-medium text-slate-700">{s.name}</span>
                      <Badge className={s.available ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}>
                        {s.available ? 'متاح' : 'غير متاح'}
                      </Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {d.handledProblemTypeIds.map((ptId) => (
                    <Badge key={ptId} className="bg-primary-50 text-primary-700">
                      {problemTypes.find((p) => p.id === ptId)?.label}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* التوجيه */}
      {active === 'routing' && (
        <Card title="تحديد الجهة المسؤولة عن كل نوع مشكلة">
          <p className="mb-4 text-sm text-slate-500">
            أي تعديل هنا ينعكس فورًا على توجيه الطلبات الجديدة — ويُسجل في سجل الإجراءات.
          </p>
          <div className="space-y-2">
            {routingRules.map((r) => {
              const pt = problemTypes.find((p) => p.id === r.problemTypeId);
              return (
                <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-slate-800">{pt?.label}</span>
                    <span className="text-xs text-slate-400">{r.collegeId === '*' ? 'كل الكليات' : r.collegeId}</span>
                  </div>
                  <Select value={r.deskId} onChange={(e) => updateRoutingRule(r.id, e.target.value)} className="!w-64 !py-1.5">
                    {serviceDesks.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </Select>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* قواعد الأولوية */}
      {active === 'priority' && (
        <Card title="قواعد الأولوية">
          <p className="mb-4 text-sm text-slate-500">
            الأولوية لا يحددها الطالب — هذه القواعد هي التي تحسب Priority Score لكل طلب، وتراكم الانتظار يضمن عدم إهمال الحالات العادية.
          </p>
          <div className="space-y-2">
            {priorityRules.map((r) => (
              <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 px-4 py-3">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={r.enabled}
                    onChange={(e) => updatePriorityRule(r.id, { enabled: e.target.checked })}
                    className="h-4 w-4 rounded"
                  />
                  <span className={`text-sm font-medium ${r.enabled ? 'text-slate-800' : 'text-slate-400 line-through'}`}>
                    {r.label}
                  </span>
                </label>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-slate-400">النقاط</span>
                  <input
                    type="number"
                    value={r.points}
                    min={0}
                    max={50}
                    onChange={(e) => updatePriorityRule(r.id, { points: Number(e.target.value) })}
                    className="w-20 rounded-lg border border-slate-200 px-2 py-1.5 text-center text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* النماذج */}
      {active === 'forms' && (
        <Card title="إدارة النماذج">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newForm.trim()) {
                addForm(newForm.trim());
                setNewForm('');
              }
            }}
            className="mb-4 flex gap-2"
          >
            <Input placeholder="اسم النموذج الجديد..." value={newForm} onChange={(e) => setNewForm(e.target.value)} />
            <Button type="submit" disabled={!newForm.trim()} icon={<Plus className="h-4 w-4" />}>إنشاء</Button>
          </form>
          <div className="space-y-2">
            {forms.map((f) => (
              <div key={f.id} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-slate-800">{f.name}</div>
                  <div className="text-xs text-slate-400">{formatNumber(f.fieldsCount)} حقول</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleForm(f.id)}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${f.active ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}
                  >
                    {f.active ? 'مفعّل' : 'معطّل'}
                  </button>
                  <button onClick={() => removeForm(f.id)} className="rounded-lg p-1.5 text-slate-300 hover:bg-red-50 hover:text-red-500">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* مصادر المعرفة */}
      {active === 'knowledge' && (
        <Card title="مصادر معرفة المساعد">
          <p className="mb-4 text-sm text-slate-500">المصادر التي يعتمد عليها المساعد في إجاباته (مبسطة للديمو).</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newSource.trim()) {
                addKnowledgeSource(newSource.trim(), 'نص');
                setNewSource('');
              }
            }}
            className="mb-4 flex gap-2"
          >
            <Input placeholder="اسم المصدر الجديد..." value={newSource} onChange={(e) => setNewSource(e.target.value)} />
            <Button type="submit" disabled={!newSource.trim()} icon={<Plus className="h-4 w-4" />}>إضافة</Button>
          </form>
          <div className="space-y-2">
            {knowledgeSources.map((k) => (
              <div key={k.id} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
                <div>
                  <div className="text-sm font-medium text-slate-800">{k.name}</div>
                  <div className="text-xs text-slate-400">{k.type} · أُضيف {k.addedAt}</div>
                </div>
                <button onClick={() => removeKnowledgeSource(k.id)} className="rounded-lg p-1.5 text-slate-300 hover:bg-red-50 hover:text-red-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
