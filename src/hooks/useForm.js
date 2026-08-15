// Generic controlled-form hook.
//
// This is the "screen-local state" starting point: it owns the field values so
// screens stay declarative. Pair it with a mutator from context to submit.
//
// Usage:
//   const { values, setField, reset, isEmpty } = useForm({ title: '', description: '' });
//   <TextInput value={values.title} onChangeText={(text) => setField('title', text)}/>

import { useState } from "react";

export function useForm(initialValues = {}) {
    const [values, setValues] = useState(initialValues);

    // update a single field by name, leaving the rest untouched
    const setField = (name, value) => {
        setValues(prev => ({ ...prev, [name]: value }));
    };

    // restore the values the form started with
    const reset = () => {
        setValues(initialValues);
    };

    // true when any field is still blank - handy for cheap validation
    const isEmpty = Object.values(values).some(value => !value);

    return { values, setField, setValues, reset, isEmpty };
}
