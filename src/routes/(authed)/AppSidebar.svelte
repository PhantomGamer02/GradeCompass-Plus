<script lang="ts">
	import { page } from '$app/state';
	import { removeCourseType } from '$lib';
	import { brand } from '$lib/brand';
	import { buttonVariants } from '$lib/components/ui/button';
	import Button from '$lib/components/ui/button/button.svelte';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import * as Sidebar from '$lib/components/ui/sidebar/index.js';
	import { Spinner } from '$lib/components/ui/spinner';
	import { initializeGradebookCatalog } from '$lib/grades/catalog.svelte';
	import { getActiveGradebook } from '$lib/grades/gradebook';
	import AppWindowMacIcon from '@lucide/svelte/icons/app-window-mac';
	import CalendarDaysIcon from '@lucide/svelte/icons/calendar-days';
	import CalendarClockIcon from '@lucide/svelte/icons/calendar-clock';
	import CircleUserIcon from '@lucide/svelte/icons/circle-user';
	import EllipsisVerticalIcon from '@lucide/svelte/icons/ellipsis-vertical';
	import FolderOpenIcon from '@lucide/svelte/icons/folder-open';
	import InboxIcon from '@lucide/svelte/icons/inbox';
	import LogOutIcon from '@lucide/svelte/icons/log-out';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import NotebookTextIcon from '@lucide/svelte/icons/notebook-text';
	import SunIcon from '@lucide/svelte/icons/sun';
	import { mode, toggleMode } from 'mode-watcher';
	import { onMount, type Component } from 'svelte';
	import { fade } from 'svelte/transition';
	import { installPrompt } from '../../hooks.client';
	import { loadStudentInfo, studentInfoState } from './studentinfo/studentInfo.svelte';

	function logOut() {
		localStorage.clear();
		location.assign('/login');
	}

	const courses = $derived(getActiveGradebook()?.Courses.Course);

	function installWebApp() {
		$installPrompt.prompt?.();
	}

	loadStudentInfo();

	const data = {
		grades: {
			title: 'Grades',
			url: '/grades',
			icon: NotebookTextIcon
		},
		header: [
			{
			title: 'Mail',
			url: '/mail',
			icon: InboxIcon
			},
			{
			title: 'Attendance',
			url: '/attendance',
			icon: CalendarDaysIcon
			},
			{
				title: 'Schedule',
				url: '/schedule',
				icon: CalendarClockIcon
			}
		],
		documents: {
			title: 'Documents',
			url: '/documents',
			icon: FolderOpenIcon
		},
		pwaPrompt: {
			title: 'Install Web App',
			onclick: installWebApp,
			icon: AppWindowMacIcon
		},
		user: {
			title: studentInfoState.data?.FormattedName ?? 'Student Info',
			url: '/studentinfo',
			icon: CircleUserIcon
		},
		logOut: {
			title: 'Log Out',
			onclick: logOut,
			icon: LogOutIcon
		},
	};

	onMount(() => {
		initializeGradebookCatalog();
	});
</script>

{#snippet menuItem({
	title,
	url,
	onclick,
	icon: Icon
}: {
	title: string;
	url?: string;
	onclick?: () => void;
	icon: Component;
})}
	<Sidebar.MenuItem>
		<Sidebar.MenuButton class="h-10 text-base">
			{#snippet child({ props })}
				{#if url}
					<a href={url} {...props}>
						<Icon /> <span>{title}</span>
					</a>
				{:else}
					<button {onclick} {...props}>
						<Icon /> <span>{title}</span>
					</button>
				{/if}
			{/snippet}
		</Sidebar.MenuButton>
	</Sidebar.MenuItem>
{/snippet}

<Sidebar.Root>
	<Sidebar.Header>
		<Sidebar.MenuItem>
			<div class="m-2 flex flex-row items-center">
				<img src="/logo.png" class="size-6" alt={brand} />
				<span class="ml-2 text-lg font-bold tracking-tight">
					{brand.replace(/ Plus$/, '')}
					<span class="bg-gradient-to-r from-[#8c52ff] via-[#a855f7] to-[#c084fc] bg-clip-text text-transparent">
						Plus
					</span>
				</span>
			</div>
		</Sidebar.MenuItem>
	</Sidebar.Header>

	<Sidebar.Content>
		<Sidebar.Menu>
			{#each data.header as item (item.title)}
				{@render menuItem(item)}
			{/each}

			<Sidebar.MenuItem>
				<Sidebar.MenuButton class="h-10 text-base">
					{#snippet child({ props })}
						<a href={data.grades.url} {...props}>
							<data.grades.icon /> <span>{data.grades.title}</span>
						</a>
					{/snippet}
				</Sidebar.MenuButton>

				<svelte:boundary>
					{#if courses}
						<Sidebar.MenuSub>
							{#each courses as Course, index (`${index}:${Course._CourseID}`)}
								<Sidebar.MenuSubItem>
									<Sidebar.MenuSubButton
										class="h-8 truncate text-base {page.params.index === index.toString()
											? 'font-bold'
											: ''}"
									>
										{#snippet child({ props })}
											<a href={`${data.grades.url}/${index.toString()}`} {...props}>
												{removeCourseType(Course._CourseName)}
											</a>
										{/snippet}
									</Sidebar.MenuSubButton>
								</Sidebar.MenuSubItem>
							{/each}
						</Sidebar.MenuSub>
					{/if}

					{#snippet pending()}
						<Sidebar.MenuSub>
							<div class="flex w-full items-center justify-center p-4">
								<Spinner />
							</div>
						</Sidebar.MenuSub>
					{/snippet}
				</svelte:boundary>
			</Sidebar.MenuItem>

			{@render menuItem(data.documents)}
		</Sidebar.Menu>

		<Sidebar.MenuItem class="mx-2 mt-auto">
			<Button
				href="/privacy"
				variant="ghost"
				class="text-muted-foreground h-auto border py-3 text-xs whitespace-normal"
			>
				No accounts, no database. Your grades are stored on-device.
			</Button>
		</Sidebar.MenuItem>
	</Sidebar.Content>

	<Sidebar.Footer>
		<Sidebar.Menu class="gap-2">
			{#if $installPrompt.prompt}
				<div transition:fade>
					{@render menuItem(data.pwaPrompt)}
				</div>
			{/if}

			<Sidebar.MenuItem>
				<Sidebar.MenuButton class="h-10 text-base">
					{#snippet child({ props })}
						<div class="flex items-center gap-1">
							<a href={data.user.url} {...props}>
								<data.user.icon /> <span>{data.user.title}</span>
							</a>

							<DropdownMenu.Root>
								<DropdownMenu.Trigger class={buttonVariants({ variant: 'ghost', size: 'icon-lg' })}>
									<EllipsisVerticalIcon />
								</DropdownMenu.Trigger>

								<DropdownMenu.Content>
									<DropdownMenu.Item onclick={toggleMode} class="h-9">
										<MoonIcon
											class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"
										/>
										<SunIcon
											class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0"
										/>
										{mode.current === 'light' ? 'Dark Mode' : 'Light Mode'}
									</DropdownMenu.Item>

					<DropdownMenu.Item onclick={data.logOut.onclick} class="h-9">
						<data.logOut.icon />
						{data.logOut.title}
					</DropdownMenu.Item>
								</DropdownMenu.Content>
							</DropdownMenu.Root>
						</div>
					{/snippet}
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>

		</Sidebar.Menu>
	</Sidebar.Footer>
</Sidebar.Root>
