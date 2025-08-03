<template>
  <div id="mainPage" class="_container">
    <div class="filters">
      <!-- Поиск -->
      <input v-model="filters.search" placeholder="Search by name" class="border px-2 py-1 rounded" />

      <select v-model="filters.gender_sort" class="border px-2 py-1 rounded">
        <option value="">Default Gender Order</option>
        <option value="male_first">Male First</option>
        <option value="female_first">Female First</option>
      </select>

      <!-- Программы -->
      <select v-model="filters.program_id" class="border px-2 py-1 rounded">
        <option value="">All Programs</option>
        <option v-for="program in AllInfo.programs" :key="program._id" :value="program._id">
          {{ program.program_name }}
        </option>
      </select>

      <!-- Семестры -->
      <select v-model="filters.semester_id" class="border px-2 py-1 rounded">
        <option value="">All Semesters</option>
        <option v-for="sem in AllInfo.semesters" :key="sem._id" :value="sem._id">
          {{ sem.semester_name }}
        </option>
      </select>

      <!-- Департаменты -->
      <select v-model="filters.department_id" class="border px-2 py-1 rounded">
        <option value="">All Departments</option>
        <option v-for="dept in AllInfo.departments" :key="dept._id" :value="dept._id">
          {{ dept.department_name }}
        </option>
      </select>

      <!-- Сортировка -->
      <select v-model="filters.sort" class="border px-2 py-1 rounded">
        <option value="asc">A–Я</option>
        <option value="desc">Я–A</option>
      </select>

      <!-- Сброс -->
      <button @click="resetFilters" class="bg-red-500 text-white px-3 py-1 rounded">
        Reset
      </button>
    </div>

    <table v-if="currentData.length" class="">
      <caption class="">{{ isActive.toUpperCase() }} INFORMATION</caption>
      <thead class="">
        <tr>
          <th>Photo</th>

          <th v-for="header in currentHeaders" :key="header"
            @click="header === 'first_name' || header === 'last_name' ? toggleSort(header) : null"
            class="cursor-pointer">
            <div class="name">

              {{ header }}
              <span v-if="sortBy === header">
                {{ sortDirection === 'asc' ? '↑' : sortDirection === 'desc' ? '↓' : '' }}
              </span>
            </div>
          </th>
        </tr>
      </thead>
      <tbody>

        <tr v-for="(row, index) in currentData" :key="index">
          <td>
            <img v-if="row.photo_path" :src="row.photo_path" alt="photo" class="w-10 h-10 object-cover rounded-full" />
          </td>
          <td v-for="header in currentHeaders" :key="header" class="">
            {{ formatValue(row[header]) }}
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else class="text-gray-500 mt-4">No data available for {{ isActive }}.</p>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  name: 'IndexPage',
  data() {
    return {
      isActive: 'students',
      AllInfo: {
        students: [],
        departments: [],
        programs: [],
        semesters: [],
        users: [],
      },
      filters: {
        program_id: '',
        semester_id: '',
        department_id: '',
        search: '',
        sort: 'asc',
        gender_sort: ''
      },
      sortBy: '',
      sortDirection: ''
    }
  },
  computed: {
    currentHeaders() {
      if (this.currentData.length > 0) {
        return Object.keys(this.currentData[0]).filter(key =>
          !['_id', 'country', 'enrollment_date', 'graduation_date', 'created_at', 'updated_at', '__v', 'photo_path'].includes(key)
        );
      }
      return [];
    },
    filteredStudents() {
      let list = this.AllInfo.students;

      // Поиск по имени
      if (this.filters.search) {
        const keyword = this.filters.search.toLowerCase();
        list = list.filter(student =>
          (student.first_name + ' ' + student.last_name).toLowerCase().includes(keyword)
        );
      }

      // Фильтрация по программам, семестрам и департаментам
      list = list.filter(student => {
        const matchProgram = !this.filters.program_id || student.program_id?._id === this.filters.program_id;
        const matchSemester = !this.filters.semester_id || student.semester_id?._id === this.filters.semester_id;
        const matchDepartment = !this.filters.department_id || student.program_id?.department_id === this.filters.department_id;
        return matchProgram && matchSemester && matchDepartment;
      });

      // Сортировка по клику на first_name / last_name
      if (this.sortBy && this.sortDirection) {
        list.sort((a, b) => {
          const aVal = a[this.sortBy]?.toLowerCase?.() || '';
          const bVal = b[this.sortBy]?.toLowerCase?.() || '';
          return this.sortDirection === 'asc'
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal);
        });
      } else {
        // Сортировка по умолчанию через селект
        list.sort((a, b) => {
          const nameA = a.first_name.toLowerCase();
          const nameB = b.first_name.toLowerCase();
          return this.filters.sort === 'asc'
            ? nameA.localeCompare(nameB)
            : nameB.localeCompare(nameA);
        });
      }

      // Сортировка по полу (после сортировки по алфавиту, чтобы gender был приоритетнее)
      if (this.filters.gender_sort === 'male_first') {
        list.sort((a, b) => (a.gender === 'Male' ? -1 : 1));
      }
      if (this.filters.gender_sort === 'female_first') {
        list.sort((a, b) => (a.gender === 'Female' ? -1 : 1));
      }

      list = list.map(student => {
        const {
          _id, country, enrollment_date, graduation_date,
          created_at, updated_at, __v, photo_path, ...rest
        } = student;
        // добавим фото отдельно
        return { ...rest, photo_path };
      });

      return list;
    },
    currentData() {
      return this.filteredStudents
    }
  },
  methods: {
    resetFilters() {
      this.filters = {
        program_id: '',
        semester_id: '',
        department_id: '',
        search: '',
        sort: 'asc',
        gender_sort: ''
      }
    },
    toggleSort(field) {
      if (this.sortBy !== field) {
        this.sortBy = field;
        this.sortDirection = 'asc';
      } else {
        if (this.sortDirection === 'asc') {
          this.sortDirection = 'desc';
        } else if (this.sortDirection === 'desc') {
          this.sortDirection = '';
          this.sortBy = '';
        } else {
          this.sortDirection = 'asc';
        }
      }
    },
    showInfo(type) {
      this.isActive = type
    },
    fetchData() {
      const endpoints = ['students', 'departments', 'programs', 'semesters', 'users']
      endpoints.forEach(endpoint => {
        axios.get(`https://siut-51080457e5b0.herokuapp.com/api/${endpoint}`)
          .then(res => {
            this.AllInfo[endpoint] = res.data
          })
          .catch(err => {
            console.error(`Error loading ${endpoint}`, err)
          })
      })
    },
    formatValue(value) {
      if (!value) return '-'
      if (typeof value === 'object') {
        if (value.program_name) return value.program_name
        if (value.semester_name) return value.semester_name
        if (value.department_name) return value.department_name
        return JSON.stringify(value)
      }
      return value
    }
  },
  mounted() {
    this.fetchData()
  }
}

</script>