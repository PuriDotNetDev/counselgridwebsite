// 3D Courtroom Interactive Script
class CourtroomSimulation {
    constructor() {
        this.isActive = false;
        this.currentPhase = 'Pre-Trial';
        this.startTime = null;
        this.currentAgent = 'Judge';
        this.instructionHistory = [];
        this.transcript = [];
        
        this.initializeEventListeners();
        this.updateDisplay();
    }

    initializeEventListeners() {
        // Add event listeners for interactive elements
        document.addEventListener('DOMContentLoaded', () => {
            this.setupAnimations();
            this.initializeAI();
        });
    }

    setupAnimations() {
        // Add subtle animations to courtroom elements
        const avatars = document.querySelectorAll('.avatar-frame');
        avatars.forEach(avatar => {
            avatar.addEventListener('mouseenter', () => {
                avatar.style.transform = 'scale(1.05)';
                avatar.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.4)';
            });
            
            avatar.addEventListener('mouseleave', () => {
                avatar.style.transform = 'scale(1)';
                avatar.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
            });
        });

        // Jury member interactions
        const juryMembers = document.querySelectorAll('.jury-member');
        juryMembers.forEach(member => {
            member.addEventListener('click', () => {
                this.highlightJuryMember(member);
            });
        });
    }

    initializeAI() {
        // Initialize AI agents with human guidance capabilities
        console.log('AI agents initialized with human oversight capabilities');
        this.addTranscriptEntry('System', 'AI agents ready. Human guidance available for additional instructions.');
    }

    // Trial Control Functions
    startTrial() {
        if (this.isActive) return;
        
        this.isActive = true;
        this.startTime = new Date();
        this.currentPhase = 'Opening Statements';
        
        this.updateDisplay();
        this.addTranscriptEntry('Judge', 'Court is now in session. AI agents will conduct proceedings with human guidance available.');
        
        // Start AI-driven trial simulation
        this.simulateTrialPhase();
    }

    pauseTrial() {
        this.isActive = false;
        this.updateDisplay();
        this.addTranscriptEntry('System', 'Trial paused. Human guidance can be provided at any time.');
    }

    resetTrial() {
        this.isActive = false;
        this.currentPhase = 'Pre-Trial';
        this.startTime = null;
        this.transcript = [];
        this.instructionHistory = [];
        
        this.updateDisplay();
        this.clearTranscript();
        this.addTranscriptEntry('System', 'Trial reset. Ready to begin new session.');
    }

    // Human Guidance Functions
    toggleJudgeInstructions() {
        this.currentAgent = 'Judge';
        this.openGuidancePanel();
    }

    togglePlaintiffInstructions() {
        this.currentAgent = 'Plaintiff Counsel';
        this.openGuidancePanel();
    }

    toggleDefenseInstructions() {
        this.currentAgent = 'Defense Counsel';
        this.openGuidancePanel();
    }

    toggleWitnessInstructions() {
        this.currentAgent = 'Expert Witness';
        this.openGuidancePanel();
    }

    toggleJuryInstructions() {
        this.currentAgent = 'Jury Panel';
        this.openGuidancePanel();
    }

    openGuidancePanel() {
        const panel = document.getElementById('humanGuidancePanel');
        const agentSpan = document.getElementById('currentAgent');
        
        agentSpan.textContent = this.currentAgent;
        panel.style.display = 'block';
        
        // Add entry to instruction history
        this.addInstructionHistory(`Human guidance panel opened for ${this.currentAgent}`);
    }

    closeGuidancePanel() {
        const panel = document.getElementById('humanGuidancePanel');
        panel.style.display = 'none';
    }

    sendInstructions() {
        const instructions = document.getElementById('humanInstructions').value.trim();
        
        if (!instructions) {
            alert('Please enter instructions before sending.');
            return;
        }

        // Add to instruction history
        this.addInstructionHistory(`Instructions sent to ${this.currentAgent}: ${instructions}`);
        
        // Process instructions (AI would implement these)
        this.processHumanInstructions(this.currentAgent, instructions);
        
        // Clear input
        document.getElementById('humanInstructions').value = '';
        
        // Close panel
        this.closeGuidancePanel();
        
        // Add to transcript
        this.addTranscriptEntry('Human Supervisor', `Additional instructions provided to ${this.currentAgent}`);
    }

    clearInstructions() {
        document.getElementById('humanInstructions').value = '';
    }

    processHumanInstructions(agent, instructions) {
        // This is where AI would process human instructions
        console.log(`Processing human instructions for ${agent}: ${instructions}`);
        
        // Simulate AI response
        setTimeout(() => {
            this.addTranscriptEntry(agent, `Acknowledging human guidance: ${instructions.substring(0, 50)}...`);
        }, 1000);
    }

    addInstructionHistory(entry) {
        const historyList = document.getElementById('instructionHistory');
        const timestamp = new Date().toLocaleTimeString();
        
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <div class="history-timestamp">${timestamp}</div>
            <div class="history-text">${entry}</div>
        `;
        
        historyList.appendChild(historyItem);
        historyList.scrollTop = historyList.scrollHeight;
        
        this.instructionHistory.push({ timestamp, entry });
    }

    // Evidence Functions
    addEvidence() {
        const evidenceTypes = ['Document', 'Photo', 'Video', 'Audio', 'Expert Report'];
        const randomType = evidenceTypes[Math.floor(Math.random() * evidenceTypes.length)];
        const evidenceId = `evidence_${Date.now()}`;
        
        const evidenceList = document.getElementById('evidenceList');
        const evidenceItem = document.createElement('div');
        evidenceItem.className = 'evidence-item';
        evidenceItem.innerHTML = `
            <div class="evidence-icon">
                <i class="fas fa-file-alt"></i>
            </div>
            <div class="evidence-info">
                <h5>New ${randomType}</h5>
                <p>Added by Human Supervisor</p>
            </div>
            <div class="evidence-actions">
                <button class="evidence-btn" onclick="presentEvidence('${evidenceId}')">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        `;
        
        evidenceList.appendChild(evidenceItem);
        this.addTranscriptEntry('System', `New evidence added: ${randomType}`);
    }

    presentEvidence(evidenceId) {
        this.addTranscriptEntry('Evidence System', `Evidence ${evidenceId} presented to court`);
        
        // Simulate AI analysis of evidence
        setTimeout(() => {
            this.addTranscriptEntry('AI Judge', 'Evidence analyzed and admitted to record.');
        }, 1500);
    }

    // Transcript Functions
    addTranscriptEntry(speaker, message) {
        const transcriptContent = document.getElementById('transcriptContent');
        const timestamp = new Date().toLocaleTimeString();
        
        const entry = document.createElement('div');
        entry.className = 'transcript-entry';
        entry.innerHTML = `
            <span class="speaker">${speaker}:</span>
            <span class="message">${message}</span>
            <span class="timestamp">${timestamp}</span>
        `;
        
        transcriptContent.appendChild(entry);
        transcriptContent.scrollTop = transcriptContent.scrollHeight;
        
        this.transcript.push({ speaker, message, timestamp });
    }

    clearTranscript() {
        const transcriptContent = document.getElementById('transcriptContent');
        transcriptContent.innerHTML = '';
        this.transcript = [];
    }

    toggleTranscript() {
        const transcriptPanel = document.querySelector('.transcript-panel');
        transcriptPanel.style.display = transcriptPanel.style.display === 'none' ? 'block' : 'none';
    }

    exportTranscript() {
        const transcriptText = this.transcript.map(entry => 
            `[${entry.timestamp}] ${entry.speaker}: ${entry.message}`
        ).join('\n');
        
        const blob = new Blob([transcriptText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `courtroom-transcript-${new Date().toISOString().split('T')[0]}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }

    // Jury Functions
    highlightJuryMember(member) {
        // Remove previous highlights
        document.querySelectorAll('.jury-member').forEach(m => {
            m.style.transform = 'scale(1)';
            m.style.boxShadow = 'none';
        });
        
        // Highlight selected member
        member.style.transform = 'scale(1.1)';
        member.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.4)';
        
        const memberNumber = member.getAttribute('data-member');
        this.addTranscriptEntry('System', `Jury member ${memberNumber} selected for human guidance`);
    }

    // Trial Simulation
    simulateTrialPhase() {
        if (!this.isActive) return;
        
        const phases = [
            'Opening Statements',
            'Plaintiff Case',
            'Defense Case',
            'Cross-Examination',
            'Closing Arguments',
            'Jury Deliberation',
            'Verdict'
        ];
        
        const currentIndex = phases.indexOf(this.currentPhase);
        const nextPhase = phases[currentIndex + 1] || 'Trial Complete';
        
        setTimeout(() => {
            if (this.isActive) {
                this.currentPhase = nextPhase;
                this.updateDisplay();
                this.addTranscriptEntry('AI Judge', `Moving to phase: ${nextPhase}`);
                
                if (nextPhase !== 'Trial Complete') {
                    this.simulateTrialPhase();
                } else {
                    this.completeTrial();
                }
            }
        }, 5000); // 5 seconds per phase
    }

    completeTrial() {
        this.isActive = false;
        this.addTranscriptEntry('AI Judge', 'Trial complete. Human guidance was available throughout the process.');
        this.updateDisplay();
    }

    // Display Updates
    updateDisplay() {
        // Update trial phase
        const phaseElement = document.getElementById('trialPhase');
        if (phaseElement) {
            phaseElement.textContent = this.currentPhase;
        }
        
        // Update duration
        const durationElement = document.getElementById('trialDuration');
        if (durationElement && this.startTime) {
            const elapsed = Math.floor((new Date() - this.startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            durationElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        
        // Update trial controls
        const startBtn = document.querySelector('.trial-btn.primary');
        const pauseBtn = document.querySelector('.trial-btn.secondary');
        
        if (startBtn) startBtn.style.display = this.isActive ? 'none' : 'flex';
        if (pauseBtn) pauseBtn.style.display = this.isActive ? 'flex' : 'none';
        
        // Continue updating duration if trial is active
        if (this.isActive) {
            setTimeout(() => this.updateDisplay(), 1000);
        }
    }
}

// Initialize courtroom simulation
const courtroom = new CourtroomSimulation();

// Global functions for HTML onclick handlers
function startTrial() { courtroom.startTrial(); }
function pauseTrial() { courtroom.pauseTrial(); }
function resetTrial() { courtroom.resetTrial(); }
function toggleJudgeInstructions() { courtroom.toggleJudgeInstructions(); }
function togglePlaintiffInstructions() { courtroom.togglePlaintiffInstructions(); }
function toggleDefenseInstructions() { courtroom.toggleDefenseInstructions(); }
function toggleWitnessInstructions() { courtroom.toggleWitnessInstructions(); }
function toggleJuryInstructions() { courtroom.toggleJuryInstructions(); }
function closeGuidancePanel() { courtroom.closeGuidancePanel(); }
function sendInstructions() { courtroom.sendInstructions(); }
function clearInstructions() { courtroom.clearInstructions(); }
function addEvidence() { courtroom.addEvidence(); }
function presentEvidence(id) { courtroom.presentEvidence(id); }
function toggleTranscript() { courtroom.toggleTranscript(); }
function exportTranscript() { courtroom.exportTranscript(); }

// Add some initial content
document.addEventListener('DOMContentLoaded', () => {
    // Add initial transcript entry
    courtroom.addTranscriptEntry('System', '3D Courtroom loaded. AI agents ready with human guidance capabilities.');
    courtroom.addTranscriptEntry('System', 'Human supervisors can provide additional instructions to any AI agent at any time.');
}); 