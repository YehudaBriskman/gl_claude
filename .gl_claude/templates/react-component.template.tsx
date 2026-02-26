project_name={project_name}

/**
 * React Component Template for {project_name} Frontend
 *
 * Components should follow this structure:
 * 1. Imports (grouped: react, external, internal, types, styles)
 * 2. Types and interfaces
 * 3. Component definition
 *
 * Replace {{ComponentName}} with your component name (e.g., AircraftCard, MissionForm)
 */

// 1. Imports
import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { {{DataType}} } from '@{project_name}/types';

// 2. Types and interfaces
interface {{ComponentName}}Props {
  // Keep props to 0-3 parameters
  // If more needed, group related props into objects
  id: string;
  onAction?: (data: {{DataType}}) => void;
}

// 3. Component definition
export function {{ComponentName}}({ id, onAction }: {{ComponentName}}Props) {
  // 3a. Hooks (useState, useQuery, useContext, etc.)
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['{{resource}}', id],
    queryFn: () => fetch{{DataType}}(id),
  });

  const mutation = useMutation({
    mutationFn: update{{DataType}},
    onSuccess: (updatedData) => {
      queryClient.invalidateQueries({ queryKey: ['{{resource}}', id] });
      onAction?.(updatedData);
    },
  });

  // 3b. Event handlers
  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = (newData: Partial<{{DataType}}>) => {
    mutation.mutate({ id, data: newData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  // 3c. Effects (if needed)
  useEffect(() => {
    // Side effects here
    return () => {
      // Cleanup
    };
  }, [id]);

  // 3d. Early returns for loading/error states
  if (isLoading) {
    return (
      <Card className="p-4">
        <div className="animate-pulse">Loading...</div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-4 border-red-500">
        <p className="text-red-600">Error loading data</p>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="p-4">
        <p className="text-gray-500">No data found</p>
      </Card>
    );
  }

  // 3e. Main render
  return (
    <Card className="p-4">
      <div className="space-y-4">
        {isEditing ? (
          <EditView
            data={data}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : (
          <ReadView
            data={data}
            onEdit={handleEdit}
          />
        )}
      </div>
    </Card>
  );
}

// Sub-components (if needed for complex components)
interface ReadViewProps {
  data: {{DataType}};
  onEdit: () => void;
}

function ReadView({ data, onEdit }: ReadViewProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold">{data.name}</h3>
      <p className="text-sm text-gray-600">{data.description}</p>
      <Button onClick={onEdit}>Edit</Button>
    </div>
  );
}

interface EditViewProps {
  data: {{DataType}};
  onSave: (data: Partial<{{DataType}}>) => void;
  onCancel: () => void;
}

function EditView({ data, onSave, onCancel }: EditViewProps) {
  const [formData, setFormData] = useState(data);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Form fields */}
      <div className="flex gap-2">
        <Button type="submit">Save</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
