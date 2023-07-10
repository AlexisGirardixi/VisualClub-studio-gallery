<template>
  <div class="project">
    <button class="project__buttonDropdown" @click="toogleDropdown">
      <div class="project__blockName">
        <img
          src="../public/picture/svg/IconDropdown.svg"
          alt=""
          width="20"
          height="20"
          class="project__icon"
        /><span>{{ projectData.selectProject.name }}</span>
      </div>
      <span class="project__tag project__tag--gutter">
        {{ projectData.selectProject.tag }}</span
      >
    </button>
    <ul v-show="projectData.isOpen" class="project__dropdownMenu">
      <li
        v-for="option in projectData.options"
        :key="option.name"
        @click="selectProject(option)"
      >
        <div
          v-if="option.name !== projectData.selectProject.name"
          class="project__dropdownItem"
        >
          <NuxtLink to="#">{{ option.name }}</NuxtLink>
          <span class="project__tag"> {{ option.tag }}</span>
        </div>
      </li>
    </ul>
    <ul>
      <li
        v-for="item in projectData.selectProject.picture"
        :key="item.name"
      ></li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const projectData = reactive({
  isOpen: false,
  selectProject: {
    name: 'Hills',
    tag: '#webdesign #traniningwork',
    picture: [{ url: '', name: '' }],
  },
  options: [
    {
      name: 'Hills',
      tag: '#webdesign #traniningwork',
      picture: [{ url: '', name: '' }],
    },
    {
      name: 'Visual Club',
      tag: '#branding #webdesign',
      picture: [{ url: '', name: '' }],
    },
    { name: 'MTV', tag: '#motiondesign', picture: [{ url: '', name: '' }] },
    {
      name: 'mastenn',
      tag: '#branding #webdesign',
      picture: [{ url: '', name: '' }],
    },
    {
      name: 'Un Dernier Verre',
      tag: '#editorialdesign',
      picture: [{ url: '', name: '' }],
    },
    {
      name: 'Lafineco',
      tag: '#branding #webdesign',
      picture: [{ url: '', name: '' }],
    },
    { name: 'Dalziel', tag: '#photography', picture: [{ url: '', name: '' }] },
    {
      name: 'IMM',
      tag: '#webdesign #traniningwork',
      picture: [{ url: '', name: '' }],
    },
    {
      name: 'Diversion',
      tag: '#editorialdesign',
      picture: [{ url: '', name: '' }],
    },
    {
      name: 'Colombaix',
      tag: '#photography',
      picture: [{ url: '', name: '' }],
    },
    {
      name: 'Nom à Jamais Provisoire',
      tag: '#editorialdesign',
      picture: [{ url: '', name: '' }],
    },
    { name: 'Bond', tag: '#appdesign', picture: [{ url: '', name: '' }] },
  ],
})

const toogleDropdown = () => {
  projectData.isOpen = !projectData.isOpen
}

const selectProject = (project: any) => {
  if (project.name !== projectData.selectProject.name) {
    projectData.selectProject = project
  }
  projectData.selectProject = project
  projectData.isOpen = false
}
</script>

<style scoped lang="scss">
.project {
  border-bottom: 1px solid #b9b9b9;
}

.project__blockName {
  display: flex;
  align-items: center;
  margin-left: $gutter * 1.5;
}

.project__icon {
  margin-right: 10px;
}

.project__buttonDropdown {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100vw;
  height: 41px;
}

.project__dropdownMenu {
  margin-left: $gutter * 4.5;
  margin-right: $gutter * 2;
}

.project__dropdownItem {
  margin-bottom: $gutter;
  display: flex;
  justify-content: space-between;
}

.project__tag {
  color: #b9b9b9;

  &--gutter {
    margin-right: $gutter * 2;
  }
}
</style>
