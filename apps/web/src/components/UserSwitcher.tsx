import { useMemo, useState } from 'react';
import { setUserId } from '../lib/session';

const users = [
  { id: '3d6f0a9c-6cde-4ce9-bd5a-e2911f70c101', label: 'Ava Song' },
  { id: '3d6f0a9c-6cde-4ce9-bd5a-e2911f70c102', label: 'Leo Park' },
  { id: '3d6f0a9c-6cde-4ce9-bd5a-e2911f70c103', label: 'Mia Chen' },
];
const fallbackUserId = users[0]!.id;

export const UserSwitcher = () => {
  const [value, setValue] = useState(() => window.localStorage.getItem('taste-user-id') ?? fallbackUserId);
  const options = useMemo(() => users, []);

  return (
    <label className="switcher">
      <span>Viewer</span>
      <select
        value={value}
        onChange={(event) => {
          const nextValue = event.target.value;
          setValue(nextValue);
          setUserId(nextValue);
          window.location.reload();
        }}
      >
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};
